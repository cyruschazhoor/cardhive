variable "resource_group_name" {
  description = "The name of the resource group"
  type        = string
}

variable "location" {
  description = "The Azure region for compute resources"
  type        = string
}

variable "frontend_subnet_id" {
  description = "Subnet ID for frontend compute"
  type        = string
}

variable "backend_subnet_id" {
  description = "Subnet ID for backend compute"
  type        = string
}

variable "admin_username" {
  description = "Admin username for Linux VMs"
  type        = string
  default     = "azureuser"
}

variable "ssh_public_key" {
  description = "SSH public key for VM authentication"
  type        = string
  default     = ""
}

variable "vm_size" {
  description = "Virtual Machine SKU size"
  type        = string
  default     = "Standard_B2s"
}

variable "db_host" {
  description = "Database host FQDN"
  type        = string
}

variable "db_name" {
  description = "Database name"
  type        = string
  default     = "tlc_db"
}

variable "db_user" {
  description = "Database username"
  type        = string
}

variable "db_password" {
  description = "Database password"
  type        = string
  sensitive   = true
}

variable "tags" {
  description = "Resource tags"
  type        = map(string)
  default     = {}
}
