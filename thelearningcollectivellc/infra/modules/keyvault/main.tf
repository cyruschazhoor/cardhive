data "azurerm_client_config" "current" {}

resource "azurerm_key_vault" "main" {
  name                        = var.keyvault_name
  location                    = var.location
  resource_group_name         = var.resource_group_name
  enabled_for_disk_encryption = true
  tenant_id                   = data.azurerm_client_config.current.tenant_id
  soft_delete_retention_days  = 7
  purge_protection_enabled    = false
  sku_name                    = "standard"
  enable_rbac_authorization   = false
  tags                        = var.tags

  access_policy {
    tenant_id = data.azurerm_client_config.current.tenant_id
    object_id = data.azurerm_client_config.current.object_id

    key_permissions = [
      "Get", "List", "Create", "Delete", "Update",
    ]

    secret_permissions = [
      "Get", "List", "Set", "Delete", "Purge", "Recover",
    ]

    certificate_permissions = [
      "Get", "List",
    ]
  }
}

# Secret: Database Admin Username
resource "azurerm_key_vault_secret" "db_user" {
  name         = "database-admin-username"
  value        = var.db_user
  key_vault_id = azurerm_key_vault.main.id
}

# Secret: Database Admin Password
resource "azurerm_key_vault_secret" "db_password" {
  name         = "database-admin-password"
  value        = var.db_password
  key_vault_id = azurerm_key_vault.main.id
}
