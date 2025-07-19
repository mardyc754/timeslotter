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