variable "resource_group_name" {
  description = "The name of the resource group"
  type        = string
}

variable "location" {
  description = "The Azure region for the key vault"
  type        = string
}

variable "keyvault_name" {
  description = "Name of the Azure Key Vault (must be globally unique)"
  type        = string
}

variable "db_password" {
  description = "Database administrator password to store securely in Key Vault"
  type        = string
  sensitive   = true
}

variable "db_user" {
  description = "Database administrator username"
  type        = string
  default     = "tlc_admin"
}

variable "tags" {
  description = "Resource tags"
  type        = map(string)
  default     = {}
}
