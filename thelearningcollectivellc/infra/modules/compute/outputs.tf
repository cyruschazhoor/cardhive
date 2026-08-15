output "frontend_public_ip" {
  description = "Public IP address of the frontend service"
  value       = azurerm_public_ip.frontend.ip_address
}

output "frontend_vm_id" {
  description = "Virtual Machine ID for Frontend"
  value       = azurerm_linux_virtual_machine.frontend.id
}

output "backend_private_ip" {
  description = "Private IP address of the backend service"
  value       = azurerm_network_interface.backend.private_ip_address
}

output "backend_vm_id" {
  description = "Virtual Machine ID for Backend"
  value       = azurerm_linux_virtual_machine.backend.id
}
