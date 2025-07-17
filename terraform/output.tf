output "admin_client_url" {
  value = google_cloud_run_v2_service.admin_client.urls[0]
}

output "admin_server_url" {
  value = google_cloud_run_v2_service.admin_server.urls[0]
}

output "docker_repository_url" {
  value = "https://${var.region}-docker.pkg.dev/${var.project_id}/${var.repository_name}/"
}