package main

import (
	"database/sql"
	"fmt"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	_ "github.com/lib/pq"
)

type ResourceItem struct {
	ID          int       `json:"id"`
	Title       string    `json:"title"`
	Description string    `json:"description"`
	Category    string    `json:"category"`
	CreatedAt   time.Time `json:"created_at"`
}

type HealthResponse struct {
	Status      string `json:"status"`
	Environment string `json:"environment"`
	Database    string `json:"database"`
	Timestamp   string `json:"timestamp"`
}

var db *sql.DB

func initDB() {
	dbHost := getEnv("DB_HOST", "localhost")
	dbPort := getEnv("DB_PORT", "5432")
	dbUser := getEnv("DB_USER", "postgres")
	dbPassword := getEnv("DB_PASSWORD", "postgres")
	dbName := getEnv("DB_NAME", "tlc_db")
	sslMode := getEnv("DB_SSLMODE", "disable")

	connStr := fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=%s",
		dbHost, dbPort, dbUser, dbPassword, dbName, sslMode)

	var err error
	db, err = sql.Open("postgres", connStr)
	if err != nil {
		log.Printf("Warning: Failed to connect to database: %v", err)
		return
	}

	db.SetMaxOpenConns(25)
	db.SetMaxIdleConns(5)
	db.SetConnMaxLifetime(5 * time.Minute)

	if err = db.Ping(); err != nil {
		log.Printf("Warning: Database ping failed: %v", err)
	} else {
		log.Println("Connected to PostgreSQL successfully.")
	}
}

func getEnv(key, fallback string) string {
	if value, exists := os.LookupEnv(key); exists {
		return value
	}
	return fallback
}

func main() {
	initDB()

	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"*"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	r.GET("/health", func(c *gin.Context) {
		dbStatus := "connected"
		if db == nil || db.Ping() != nil {
			dbStatus = "disconnected"
		}

		c.JSON(http.StatusOK, HealthResponse{
			Status:      "healthy",
			Environment: getEnv("APP_ENV", "development"),
			Database:    dbStatus,
			Timestamp:   time.Now().UTC().Format(time.RFC3339),
		})
	})

	api := r.Group("/api")
	{
		api.GET("/items", func(c *gin.Context) {
			if db == nil || db.Ping() != nil {
				c.JSON(http.StatusOK, gin.H{
					"data": []ResourceItem{
						{
							ID:          1,
							Title:       "Introduction to Azure Cloud Architecture",
							Description: "Core cloud patterns for scalable enterprise multi-tier applications.",
							Category:    "Cloud",
							CreatedAt:   time.Now().UTC(),
						},
						{
							ID:          2,
							Title:       "Infrastructure as Code with Terraform",
							Description: "Declarative cloud resource provisioning with automated CI/CD modules.",
							Category:    "DevOps",
							CreatedAt:   time.Now().UTC(),
						},
					},
					"source": "fallback_mock",
				})
				return
			}

			rows, err := db.Query("SELECT id, title, description, category, created_at FROM items ORDER BY id ASC")
			if err != nil {
				c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
				return
			}
			defer rows.Close()

			var items []ResourceItem
			for rows.Next() {
				var item ResourceItem
				if err := rows.Scan(&item.ID, &item.Title, &item.Description, &item.Category, &item.CreatedAt); err != nil {
					continue
				}
				items = append(items, item)
			}

			c.JSON(http.StatusOK, gin.H{"data": items, "source": "postgres"})
		})

		api.POST("/items", func(c *gin.Context) {
			var input struct {
				Title       string `json:"title" binding:"required"`
				Description string `json:"description"`
				Category    string `json:"category"`
			}

			if err := c.ShouldBindJSON(&input); err != nil {
				c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
				return
			}

			if db != nil && db.Ping() == nil {
				var id int
				err := db.QueryRow("INSERT INTO items (title, description, category, created_at) VALUES ($1, $2, $3, $4) RETURNING id",
					input.Title, input.Description, input.Category, time.Now().UTC()).Scan(&id)
				if err != nil {
					c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
					return
				}
				c.JSON(http.StatusCreated, gin.H{"id": id, "message": "Item created successfully"})
				return
			}

			c.JSON(http.StatusCreated, gin.H{"message": "Item registered (DB offline mode)", "item": input})
		})
	}

	port := getEnv("PORT", "8080")
	log.Printf("The Learning Collective backend server starting on port %s...", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatalf("Server failed to run: %v", err)
	}
}
