output "admin_client_url" {
  value = google_cloud_run_service.admin-client.status[0].url
}