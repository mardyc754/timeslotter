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