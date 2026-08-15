output "server_id" {
  description = "The ID of the PostgreSQL Flexible Server"
  value       = azurerm_postgresql_flexible_server.main.id
}

output "fqdn" {
  description = "The fully qualified domain name of the PostgreSQL server"
  value       = azurerm_postgresql_flexible_server.main.fqdn
}

output "database_name" {
  description = "The name of the provisioned database"
  value       = azurerm_postgresql_flexible_server_database.main.name
}

output "admin_username" {
  description = "The administrator login for PostgreSQL"
  value       = azurerm_postgresql_flexible_server.main.administrator_login
}
