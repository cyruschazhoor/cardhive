terraform {
  required_version = ">= 1.5.0"
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.90.0"
    }
    tls = {
      source  = "hashicorp/tls"
      version = "~> 4.0.0"
    }
  }
}

provider "azurerm" {
  features {
    key_vault {
      purge_soft_delete_on_destroy    = false
      recover_soft_deleted_key_vaults = true
    }
  }
}

# Resource Group
resource "azurerm_resource_group" "main" {
  name     = var.resource_group_name
  location = var.location
  tags     = var.tags
}

# 1. Networking Tier
module "networking" {
  source               = "./modules/networking"
  resource_group_name  = azurerm_resource_group.main.name
  location             = azurerm_resource_group.main.location
  vnet_name            = var.vnet_name
  vnet_address_space   = var.vnet_address_space
  frontend_subnet_cidr = var.frontend_subnet_cidr
  backend_subnet_cidr  = var.backend_subnet_cidr
  database_subnet_cidr = var.database_subnet_cidr
  tags                 = var.tags
}

# 2. Key Vault Tier (Secrets Isolation)
module "keyvault" {
  source              = "./modules/keyvault"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  keyvault_name       = var.keyvault_name
  db_user             = var.db_admin_username
  db_password         = var.db_admin_password
  tags                = var.tags
}

# 3. Private DNS Tier (PostgreSQL)
module "dns" {
  source              = "./modules/dns"
  resource_group_name = azurerm_resource_group.main.name
  vnet_id             = module.networking.vnet_id
  tags                = var.tags
}

# 4. Database Tier (PostgreSQL Flexible Server)
module "database" {
  source                 = "./modules/database"
  resource_group_name    = azurerm_resource_group.main.name
  location               = azurerm_resource_group.main.location
  database_subnet_id     = module.networking.database_subnet_id
  private_dns_zone_id    = module.dns.private_dns_zone_id
  administrator_login    = var.db_admin_username
  administrator_password = var.db_admin_password
  db_name                = var.db_name
  sku_name               = var.postgres_sku_name
  storage_mb             = var.postgres_storage_mb
  postgres_version       = var.postgres_version
  tags                   = var.tags
  depends_on             = [module.dns]
}

# 5. Compute Tier (Frontend & Backend VMs with Provisioning)
module "compute" {
  source              = "./modules/compute"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  frontend_subnet_id  = module.networking.frontend_subnet_id
  backend_subnet_id   = module.networking.backend_subnet_id
  admin_username      = var.admin_username
  ssh_public_key      = var.ssh_public_key
  vm_size             = var.vm_size
  db_host             = module.database.fqdn
  db_name             = module.database.database_name
  db_user             = var.db_admin_username
  db_password         = var.db_admin_password
  tags                = var.tags
  depends_on          = [module.database]
}
