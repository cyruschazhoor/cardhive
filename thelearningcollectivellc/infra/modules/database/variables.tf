variable "resource_group_name" {
  description = "The name of the resource group"
  type        = string
}

variable "location" {
  description = "The Azure region for the database"
  type        = string
}

variable "server_name" {
  description = "Name of the PostgreSQL Flexible Server"
  type        = string
  default     = "psql-thelearningcollective"
}

variable "database_subnet_id" {
  description = "The ID of the delegated database subnet"
  type        = string
}

variable "private_dns_zone_id" {
  description = "The ID of the private DNS zone for PostgreSQL"
  type        = string
}

variable "administrator_login" {
  description = "PostgreSQL administrator login name"
  type        = string
  default     = "tlc_admin"
}

variable "administrator_password" {
  description = "PostgreSQL administrator login password"
  type        = string
  sensitive   = true
}

variable "db_name" {
  description = "Name of the initial database"
  type        = string
  default     = "tlc_db"
}

variable "sku_name" {
  description = "SKU Name for PostgreSQL Flexible Server"
  type        = string
  default     = "B_Standard_B1ms"
}

variable "storage_mb" {
  description = "Max storage allowed for PostgreSQL Flexible Server in MB"
  type        = number
  default     = 32768
}

variable "postgres_version" {
  description = "PostgreSQL server version"
  type        = string
  default     = "15"
}

variable "tags" {
  description = "Resource tags"
  type        = map(string)
  default     = {}
}
