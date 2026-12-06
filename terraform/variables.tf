variable "resource_group_name" {
  default = "expense-tracker-rg"
}

variable "location" {
  default = "indiasouthcentral"
}

variable "name_prefix" {
  default = "expense-tracker"
}

variable "ssh_public_key_path" {
  default = "~/.ssh/id_rsa.pub"
}