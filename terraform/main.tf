terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = ">= 6.43.0"
    }
  }
}

provider "google" {
  project = var.project_id
  region  = var.region
  zone    = var.zone
}

resource "google_cloud_run_service" "admin-client" {
  location = var.region
  name     = "admin-client"
  project  = var.project_id
  metadata {
    namespace = var.project_id
  }
  template {
    spec {
      containers {
        image = "europe-west1-docker.pkg.dev/timeslotter-465711/timeslotter-ar/admin-client"
        ports {
          container_port = 3000
        }
        resources {
          limits = {
            cpu    = "1000m"
            memory = "512Mi"
          }
        }
      }
    }
  }
}

resource "google_cloud_run_service_iam_binding" "admin-client_binding" {
  location = google_cloud_run_service.admin-client.location
  service  = google_cloud_run_service.admin-client.name
  role     = "roles/run.invoker"
  members = [
    "allUsers"
  ]
}
