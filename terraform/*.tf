/* Infrastructure as code */

provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "project_bucket" {
  bucket = "enterprise-app-backup-bucket"
  acl    = "private"
}

resource "aws_rds_cluster" "enterprise_db" {
  cluster_identifier      = "enterprise-db-cluster"
  engine                  = "aurora-postgresql"
  master_username         = var.db_username
  master_password         = var.db_password
  backup_retention_period = 7
}