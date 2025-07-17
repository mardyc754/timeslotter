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


### admin server variables
variable "encryption_key" {
  description = "The encryption key for sensitive data"
  type        = string
}

variable "encryption_algorithm" {
  description = "The encryption algorithm to use"
  type        = string
}

variable "database_url" {
  description = "The URL of the database"
  type        = string
}

variable "skeleton_database_url" {
  description = "The URL of the skeleton database"
  type        = string
}

variable "skeleton_database_user" {
  description = "The user for the skeleton database"
  type        = string
}

variable "skeleton_database_password" {
  description = "The password for the skeleton database user"
  type        = string
}

variable "skeleton_database_host" {
  description = "The host for the skeleton database"
  type        = string
}

variable "skeleton_database_port" {
  description = "The port for the skeleton database"
  type        = number
  default     = 5432
}

variable "skeleton_database_name" {
  description = "The name of the skeleton database"
  type        = string
}

variable "admin_jwt_secret" {
  description = "The JWT secret for admin authentication"
  type        = string
}

variable "admin_backend_base_url" {
  description = "The base URL for the admin backend"
  type        = string
  default     = "https://timeslotter-admin-server-654620757453.europe-west1.run.app"
}

variable "admin_frontend_base_url" {
  description = "The base URL for the admin frontend"
  type        = string
  default     = "https://timeslotter-admin-client-654620757453.europe-west1.run.app"
}

variable "secret_data" {
  description = "The secret data for the application"
  type        = string
  sensitive   = true
}