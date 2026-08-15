variable "resource_group_name" {
  description = "The name of the Azure resource group"
  type        = string
  default     = "rg-thelearningcollective-prod"
}

variable "location" {
  description = "The Azure region for all deployed resources"
  type        = string
  default     = "eastus"
}

variable "environment" {
  description = "Deployment environment (e.g. prod, dev, staging)"
  type        = string
  default     = "production"
}

variable "vnet_name" {
  description = "The name of the virtual network"
  type        = string
  default     = "vnet-thelearningcollective-prod"
}

variable "vnet_address_space" {
  description = "Address space for the virtual network"
  type        = list(string)
  default     = ["10.0.0.0/16"]
}

variable "frontend_subnet_cidr" {
  description = "CIDR block for the frontend subnet"
  type        = string
  default     = "10.0.1.0/24"
}

variable "backend_subnet_cidr" {
  description = "CIDR block for the backend subnet"
  type        = string
  default     = "10.0.2.0/24"
}

variable "database_subnet_cidr" {
  description = "CIDR block for the database subnet"
  type        = string
  default     = "10.0.3.0/24"
}

variable "vm_size" {
  description = "Virtual machine SKU size"
  type        = string
  default     = "Standard_B2s"
}

variable "admin_username" {
  description = "Admin username for virtual machines"
  type        = string
  default     = "tlcadmin"
}

variable "ssh_public_key" {
  description = "SSH public key for virtual machine access"
  type        = string
  default     = ""
}

variable "db_name" {
  description = "Initial PostgreSQL database name"
  type        = string
  default     = "tlc_db"
}

variable "db_admin_username" {
  description = "PostgreSQL administrator login"
  type        = string
  default     = "tlc_admin"
}

variable "db_admin_password" {
  description = "PostgreSQL administrator password"
  type        = string
  sensitive   = true
  default     = "TlcSuperSecret2026!#"
}

variable "postgres_sku_name" {
  description = "SKU Name for PostgreSQL Flexible Server"
  type        = string
  default     = "B_Standard_B1ms"
}

variable "postgres_storage_mb" {
  description = "Storage size in MB for PostgreSQL Flexible Server"
  type        = number
  default     = 32768
}

variable "postgres_version" {
  description = "PostgreSQL version"
  type        = string
  default     = "15"
}

variable "keyvault_name" {
  description = "Azure Key Vault name (must be globally unique)"
  type        = string
  default     = "kv-tlc-prod-2026"
}

variable "tags" {
  description = "Resource tags applied to all assets"
  type        = map(string)
  default = {
    Organization = "The Learning Collective LLC"
    Environment  = "Production"
    ManagedBy    = "Terraform"
    Project      = "Multi-Tier Web Platform"
  }
}
