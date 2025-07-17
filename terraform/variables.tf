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