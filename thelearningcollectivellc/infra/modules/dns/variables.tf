variable "resource_group_name" {
  description = "The name of the resource group"
  type        = string
}

variable "vnet_id" {
  description = "The ID of the virtual network to link with the private DNS zone"
  type        = string
}

variable "private_dns_zone_name" {
  description = "The name of the private DNS zone for PostgreSQL"
  type        = string
  default     = "thelearningcollective.postgres.database.azure.com"
}

variable "tags" {
  description = "Resource tags"
  type        = map(string)
  default     = {}
}
