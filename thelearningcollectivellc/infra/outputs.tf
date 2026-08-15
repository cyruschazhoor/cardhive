output "resource_group_name" {
  description = "The name of the Azure resource group"
  value       = azurerm_resource_group.main.name
}

output "frontend_public_ip" {
  description = "Public IP for accessing the web frontend application"
  value       = module.compute.frontend_public_ip
}

output "backend_private_ip" {
  description = "Private IP of the backend API service"
  value       = module.compute.backend_private_ip
}

output "database_fqdn" {
  description = "Fully Qualified Domain Name of the PostgreSQL Flexible Server"
  value       = module.database.fqdn
}

output "keyvault_uri" {
  description = "URI of the Azure Key Vault"
  value       = module.keyvault.keyvault_uri
}
