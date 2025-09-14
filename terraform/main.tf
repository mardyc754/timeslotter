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

data "google_project" "current" {}

# Build the service agent email using the format: 
# service-PROJECT_NUMBER@serverless-robot-prod.iam.gserviceaccount.com
locals {
  project_number          = data.google_project.current.number
  cloud_run_service_agent = "service-${local.project_number}@serverless-robot-prod.iam.gserviceaccount.com"
}


resource "google_secret_manager_secret" "env_secret" {
  secret_id = "SOME_VERY_SECRET_ENV"
  project   = var.project_id

  replication {
    auto {}
  }
}

resource "google_secret_manager_secret_version" "env_secret_version" {
  secret      = google_secret_manager_secret.env_secret.id
  secret_data = var.secret_data
}

resource "google_service_account" "cloud_run_service_account" {
  account_id   = "cloud-run-service-account"
  display_name = "Service Account for Cloud Run"
}

resource "google_secret_manager_secret_iam_member" "cloud_run_secret_access" {
  secret_id = google_secret_manager_secret.env_secret.id
  role      = "roles/secretmanager.secretAccessor"
  member    = "serviceAccount:${google_service_account.cloud_run_service_account.email}"
}


resource "google_artifact_registry_repository" "docker_repository" {
  provider = google

  location      = var.region
  repository_id = var.repository_name
  project       = var.project_id
  description   = "Docker repo for Cloud Run"
  format        = "DOCKER"
}

resource "google_artifact_registry_repository_iam_member" "cloud_run_service_agent_access" {
  project    = var.project_id
  location   = var.region
  repository = var.repository_name
  role       = "roles/artifactregistry.reader"
  member     = "serviceAccount:${local.cloud_run_service_agent}"
}

## admin Cloud SQL
resource "google_sql_database_instance" "timeslotter_admin_db" {
  name             = var.admin_db_name
  database_version = "POSTGRES_15"
  region           = var.region
  project          = var.project_id
  deletion_protection = false

  settings {
    tier = "db-f1-micro" 
  }

}
resource "google_sql_user" "timeslotter_users" {
  name     = var.admin_db_user
  instance = google_sql_database_instance.timeslotter_admin_db.name
  password = var.admin_db_password
}

resource "google_sql_database" "admin_db" {
  name     = var.admin_db_instance_name
  instance = google_sql_database_instance.timeslotter_admin_db.name
}

## reservation app Cloud SQL
resource "google_sql_database_instance" "timeslotter_reservation_app_db" {
  name             = var.reservation_app_db_name
  database_version = "POSTGRES_15"
  region           = var.region
  project          = var.project_id
  deletion_protection = false

  settings {
    tier = "db-f1-micro" 
  }
}
resource "google_sql_user" "reservation_app_users" {
  name     = var.reservation_app_db_user
  instance = google_sql_database_instance.timeslotter_reservation_app_db.name
  password = var.reservation_app_db_password 
}

resource "google_sql_database" "reservation_app_db" {
  name     = var.reservation_app_db_instance_name
  instance = google_sql_database_instance.timeslotter_reservation_app_db.name
}

resource "google_project_iam_binding" "cloudsql_client" {
  project = var.project_id
  role    = "roles/cloudsql.client"

  members = [
    "serviceAccount:${google_service_account.cloud_run_service_account.email}"
  ]
}


resource "google_cloud_run_v2_service" "admin_server" {
  location = var.region
  name     = "timeslotter-admin-server"
  project  = var.project_id

  deletion_protection = false

  template {

    volumes {
      name = "env-file"
      secret {
        secret = google_secret_manager_secret.env_secret.id
        items {
          version = "latest"
          path    = ".env"
        }
      }
    }

    volumes {
      name = "cloudsql"
      cloud_sql_instance {
        instances = [google_sql_database_instance.timeslotter_admin_db.connection_name]
      }
    }

    containers {
      image = "${var.region}-docker.pkg.dev/${var.project_id}/${var.repository_name}/admin-server"
      ports {
        container_port = 8080
      }
      volume_mounts {
        name       = "env-file"
        mount_path = "/secrets"
      }

      volume_mounts {
        name       = "cloudsql"
        mount_path = "/cloudsql"
      }

      resources {
        limits = {
          cpu    = "1000m"
          memory = "512Mi"
        }
      }

    }

    service_account = google_service_account.cloud_run_service_account.email

  }


  depends_on = [
    google_secret_manager_secret_iam_member.cloud_run_secret_access,
    google_artifact_registry_repository_iam_member.cloud_run_service_agent_access
  ]
}

resource "google_cloud_run_service_iam_binding" "admin_server_binding" {
  location = google_cloud_run_v2_service.admin_server.location
  service  = google_cloud_run_v2_service.admin_server.name
  role     = "roles/run.invoker"
  members = [
    "allUsers"
  ]
}


resource "google_cloud_run_v2_service" "admin_client" {
  location = var.region
  name     = "timeslotter-admin-client"
  project  = var.project_id

  deletion_protection = false

  template {
    containers {
      image = "${var.region}-docker.pkg.dev/${var.project_id}/${var.repository_name}/admin-client"
      ports {
        container_port = 3000
      }

      env {
        name  = "SSR_ADMIN_BACKEND_BASE_URL"
        value = var.admin_backend_base_url
      }

    }

    service_account = google_service_account.cloud_run_service_account.email
  }

  depends_on = [
    google_artifact_registry_repository_iam_member.cloud_run_service_agent_access,
    google_secret_manager_secret_iam_member.cloud_run_secret_access
  ]
}

resource "google_cloud_run_service_iam_binding" "admin_client_binding" {
  location = google_cloud_run_v2_service.admin_client.location
  service  = google_cloud_run_v2_service.admin_client.name
  role     = "roles/run.invoker"
  members = [
    "allUsers"
  ]
}

resource "google_cloud_run_v2_service" "reservation_app_server" {
  location = var.region
  name     = "timeslotter-reservation-app-server"
  project  = var.project_id

  deletion_protection = false

  template {

    volumes {
      name = "env-file"
      secret {
        secret = google_secret_manager_secret.env_secret.id
        items {
          version = "latest"
          path    = ".env"
        }
      }
    }

    volumes {
      name = "cloudsql"
      cloud_sql_instance {
        instances = [google_sql_database_instance.timeslotter_reservation_app_db.connection_name]
      }
    }

    containers {
      image = "${var.region}-docker.pkg.dev/${var.project_id}/${var.repository_name}/reservation-app-server"
      ports {
        container_port = 8080
      }
      volume_mounts {
        name       = "env-file"
        mount_path = "/secrets"
      }

      volume_mounts {
        name       = "cloudsql"
        mount_path = "/cloudsql"
      }


      resources {
        limits = {
          cpu    = "1000m"
          memory = "512Mi"
        }
      }
    }

    service_account = google_service_account.cloud_run_service_account.email

  }

  depends_on = [
    google_secret_manager_secret_iam_member.cloud_run_secret_access,
    google_artifact_registry_repository_iam_member.cloud_run_service_agent_access
  ]
}

resource "google_cloud_run_service_iam_binding" "reservation_app_server_binding" {
  location = google_cloud_run_v2_service.reservation_app_server.location
  service  = google_cloud_run_v2_service.reservation_app_server.name
  role     = "roles/run.invoker"
  members = [
    "allUsers"
  ]
}


resource "google_cloud_run_v2_service" "reservation_app_client" {
  location = var.region
  name     = "timeslotter-reservation-app-client"
  project  = var.project_id

  deletion_protection = false

  template {
    containers {
      image = "${var.region}-docker.pkg.dev/${var.project_id}/${var.repository_name}/reservation-app-client"
      ports {
        container_port = 3000
      }

      env {
        name  = "SSR_RESERVATION_APP_BACKEND_BASE_URL"
        value = var.reservation_app_backend_base_url
      }

      env {
        name  = "SSR_RESERVATION_APP_FRONTEND_BASE_URL"
        value = var.reservation_app_frontend_base_url
      }

      env {
        name  = "SSR_ADMIN_FRONTEND_BASE_URL"
        value = var.admin_frontend_base_url
      }

    }

    service_account = google_service_account.cloud_run_service_account.email
  }

  depends_on = [
    google_artifact_registry_repository_iam_member.cloud_run_service_agent_access,
    google_secret_manager_secret_iam_member.cloud_run_secret_access
  ]
}

resource "google_cloud_run_service_iam_binding" "reservation_app_client_binding" {
  location = google_cloud_run_v2_service.reservation_app_client.location
  service  = google_cloud_run_v2_service.reservation_app_client.name
  role     = "roles/run.invoker"
  members = [
    "allUsers"
  ]
}

