variable "project_id" {
  description = "The project ID for the GCP project"
  type        = string
  default     = "timeslotter-465711"
}

variable "region" {
  description = "The region for the GCP project"
  type        = string
  default     = "europe-west1"
}

variable "zone" {
  description = "The zone for the GCP project"
  type        = string
  default     = "europe-west1-b"
}

variable "repository_name" {
  description = "The name of the Artifact Registry repository"
  type        = string
  default     = "timeslotter-ar"
}


variable "admin_backend_base_url" {
  description = "The base URL for the admin backend"
  type        = string
}

variable "admin_frontend_base_url" {
  description = "The base URL for the admin frontend"
  type        = string
}

variable "skeleton_backend_base_url" {
  description = "The base URL for the skeleton backend"
  type        = string
}

variable "skeleton_frontend_base_url" {
  description = "The base URL for the skeleton frontend"
  type        = string
}

variable "secret_data" {
  description = "The secret data for the application"
  type        = string
  sensitive   = true
}


## admin cloud sql variables
variable "admin_db_name" {
  description = "The name of the Cloud SQL database"
  type        = string
  default     = "admin-db"
}

variable "admin_db_instance_name" {
  description = "The name of the Cloud SQL database instance"
  type        = string
  default     = "admin-db-instance"
}

variable "admin_db_user" {
  description = "The database user"
  type        = string
  default     = "admin_user"
}

variable "admin_db_password" {
  description = "The database password"
  type        = string
  sensitive   = true
}

## skeleton cloud sql variables
variable "skeleton_db_name" {
  description = "The name of the Cloud SQL database"
  type        = string
  default     = "skeleton-db"
}

variable "skeleton_db_instance_name" {
  description = "The name of the Cloud SQL database instance"
  type        = string
  default     = "skeleton-db-instance"
}

variable "skeleton_db_user" {
  description = "The database user"
  type        = string
  default     = "skeleton_user"
}

variable "skeleton_db_password" {
  description = "The database password"
  type        = string
  sensitive   = true
}
