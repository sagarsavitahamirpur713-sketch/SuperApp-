terraform {
  required_providers { aws = { source = "hashicorp/aws", version = "~> 5.0" } }
}
provider "aws" { region = var.region }

variable "region"   { default = "ap-south-1" }
variable "key_name" { description = "Existing EC2 key pair name" }
variable "my_ip"    { description = "Your public IP as x.x.x.x/32 (for SSH)" }

data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]
  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }
}

resource "aws_security_group" "superx" {
  name = "superx-sg"
  ingress { 
    from_port = 22   
    to_port = 22   
    protocol = "tcp" 
    cidr_blocks = [var.my_ip] 
  }
  ingress { 
    from_port = 80   
    to_port = 80   
    protocol = "tcp" 
    cidr_blocks = ["0.0.0.0/0"] 
  }
  ingress { 
    from_port = 30080 
    to_port = 30080 
    protocol = "tcp" 
    cidr_blocks = ["0.0.0.0/0"] 
  }
  ingress { 
    from_port = 6443 
    to_port = 6443 
    protocol = "tcp" 
    cidr_blocks = [var.my_ip] 
  }
  egress  { 
    from_port = 0 
    to_port = 0 
    protocol = "-1" 
    cidr_blocks = ["0.0.0.0/0"] 
  }
}

resource "aws_instance" "superx" {
  ami                    = data.aws_ami.ubuntu.id
  instance_type          = "t3.small"
  key_name               = var.key_name
  vpc_security_group_ids = [aws_security_group.superx.id]
  tags = { Name = "superx-server" }
}

output "public_ip" { value = aws_instance.superx.public_ip }
