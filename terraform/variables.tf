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

variable "reservation_app_backend_base_url" {
  description = "The base URL for the reservation app backend"
  type        = string
}

variable "reservation_app_frontend_base_url" {
  description = "The base URL for the reservation app frontend"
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
  default     = "admin-db"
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

## reservation app cloud sql variables
variable "reservation_app_db_name" {
  description = "The name of the Cloud SQL database"
  type        = string
  default     = "reservation-app-db"
}

variable "reservation_app_db_instance_name" {
  description = "The name of the Cloud SQL database instance"
  type        = string
  default     = "reservation-app-db"
}

variable "reservation_app_db_user" {
  description = "The database user"
  type        = string
  default     = "reservation_app_user"
}

variable "reservation_app_db_password" {
  description = "The database password"
  type        = string
  sensitive   = true
}
