# Optional SSH Key if none provided
resource "tls_private_key" "ssh" {
  count     = var.ssh_public_key == "" ? 1 : 0
  algorithm = "RSA"
  rsa_bits  = 4096
}

locals {
  ssh_key = var.ssh_public_key != "" ? var.ssh_public_key : tls_private_key.ssh[0].public_key_openssh
}

# ==============================================================================
# BACKEND COMPUTE TIER (Private Network)
# ==============================================================================

resource "azurerm_network_interface" "backend" {
  name                = "nic-backend"
  location            = var.location
  resource_group_name = var.resource_group_name
  tags                = var.tags

  ip_configuration {
    name                          = "internal"
    subnet_id                     = var.backend_subnet_id
    private_ip_address_allocation = "Dynamic"
  }
}

data "template_file" "backend_provision" {
  template = file("${path.module}/scripts/backend_provision.sh")
}

resource "azurerm_linux_virtual_machine" "backend" {
  name                  = "vm-backend"
  resource_group_name   = var.resource_group_name
  location              = var.location
  size                  = var.vm_size
  admin_username        = var.admin_username
  network_interface_ids = [azurerm_network_interface.backend.id]
  tags                  = var.tags

  admin_ssh_key {
    username   = var.admin_username
    public_key = local.ssh_key
  }

  os_disk {
    caching              = "ReadWrite"
    storage_account_type = "Standard_LRS"
  }

  source_image_reference {
    publisher = "Canonical"
    offer     = "0001-com-ubuntu-server-jammy"
    sku       = "22_04-lts-gen2"
    version   = "latest"
  }

  custom_data = base64encode(<<-EOF
    #!/bin/bash
    export DB_HOST="${var.db_host}"
    export DB_PORT="5432"
    export DB_USER="${var.db_user}"
    export DB_PASSWORD="${var.db_password}"
    export DB_NAME="${var.db_name}"
    export APP_ENV="production"
    export PORT="8080"
    ${file("${path.module}/scripts/backend_provision.sh")}
  EOF
  )
}

# ==============================================================================
# FRONTEND COMPUTE TIER (Public Ingress)
# ==============================================================================

resource "azurerm_public_ip" "frontend" {
  name                = "pip-frontend"
  location            = var.location
  resource_group_name = var.resource_group_name
  allocation_method   = "Static"
  sku                 = "Standard"
  tags                = var.tags
}

resource "azurerm_network_interface" "frontend" {
  name                = "nic-frontend"
  location            = var.location
  resource_group_name = var.resource_group_name
  tags                = var.tags

  ip_configuration {
    name                          = "public"
    subnet_id                     = var.frontend_subnet_id
    private_ip_address_allocation = "Dynamic"
    public_ip_address_id          = azurerm_public_ip.frontend.id
  }
}

resource "azurerm_linux_virtual_machine" "frontend" {
  name                  = "vm-frontend"
  resource_group_name   = var.resource_group_name
  location              = var.location
  size                  = var.vm_size
  admin_username        = var.admin_username
  network_interface_ids = [azurerm_network_interface.frontend.id]
  tags                  = var.tags

  admin_ssh_key {
    username   = var.admin_username
    public_key = local.ssh_key
  }

  os_disk {
    caching              = "ReadWrite"
    storage_account_type = "Standard_LRS"
  }

  source_image_reference {
    publisher = "Canonical"
    offer     = "0001-com-ubuntu-server-jammy"
    sku       = "22_04-lts-gen2"
    version   = "latest"
  }

  custom_data = base64encode(<<-EOF
    #!/bin/bash
    export BACKEND_URL="http://${azurerm_network_interface.backend.private_ip_address}:8080"
    export PORT="3000"
    ${file("${path.module}/scripts/frontend_provision.sh")}
  EOF
  )
}
