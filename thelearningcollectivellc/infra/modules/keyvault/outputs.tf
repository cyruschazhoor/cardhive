output "keyvault_id" {
  description = "The ID of the Azure Key Vault"
  value       = azurerm_key_vault.main.id
}

output "keyvault_uri" {
  description = "The URI of the Azure Key Vault"
  value       = azurerm_key_vault.main.vault_uri
}

output "db_user_secret_id" {
  description = "The ID of the db user secret"
  value       = azurerm_key_vault_secret.db_user.id
}

output "db_password_secret_id" {
  description = "The ID of the db password secret"
  value       = azurerm_key_vault_secret.db_password.id
}
