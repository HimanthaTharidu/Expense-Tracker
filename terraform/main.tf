module "resource_group" {
  source   = "./modules/resource-group"
  name     = var.resource_group_name
  location = var.location
}

module "network" {
  source              = "./modules/network"
  name_prefix         = var.name_prefix
  location            = module.resource_group.location
  resource_group_name = module.resource_group.name
}

module "vm" {
  source              = "./modules/vm"
  name_prefix         = var.name_prefix
  location            = module.resource_group.location
  resource_group_name = module.resource_group.name
  nic_id              = module.network.nic_id
  ssh_public_key_path = pathexpand(var.ssh_public_key_path)
  cloud_init_path     = "${path.module}/cloud-init.yaml"
}