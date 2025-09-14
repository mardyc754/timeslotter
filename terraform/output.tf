output "admin_client_url" {
  value = google_cloud_run_v2_service.admin_client.urls[0]
}

output "admin_server_url" {
  value = google_cloud_run_v2_service.admin_server.urls[0]
}

output "reservation_app_client_url" {
  value = google_cloud_run_v2_service.reservation_app_client.urls[0]
}

output "reservation_app_server_url" {
  value = google_cloud_run_v2_service.reservation_app_server.urls[0]
}

output "docker_repository_url" {
  value = "https://${var.region}-docker.pkg.dev/${var.project_id}/${var.repository_name}/"
}

# output "admin_db_url" {
#   # sensitive = true
#   value = "postgresql://${google_sql_user.timeslotter_users.name}:${google_sql_user.timeslotter_users.password}@${google_sql_database_instance.timeslotter_admin_db.public_ip_address}:5432/${google_sql_database.admin_db.name}"
# }

# output "reservation_app_db_url" {
#   # sensitive = true
#   value = "postgresql://${google_sql_user.reservation_app_users.name}:${google_sql_user.reservation_app_users.password}@${google_sql_database_instance.timeslotter_reservation_app_db.public_ip_address}:5432/${google_sql_database.reservation_app_db.name}"
# }