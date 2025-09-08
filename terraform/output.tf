output "admin_client_url" {
  value = google_cloud_run_v2_service.admin_client.urls[0]
}

output "admin_server_url" {
  value = google_cloud_run_v2_service.admin_server.urls[0]
}

output "skeleton_client_url" {
  value = google_cloud_run_v2_service.skeleton_client.urls[0]
}

output "skeleton_server_url" {
  value = google_cloud_run_v2_service.skeleton_server.urls[0]
}

output "docker_repository_url" {
  value = "https://${var.region}-docker.pkg.dev/${var.project_id}/${var.repository_name}/"
}

# output "timeslotter_db_url" {
#   sensitive = true
#   value = "postgresql://${google_sql_user.timeslotter_users.name}:${google_sql_user.timeslotter_users.password}@${google_sql_database_instance.timeslotter_admin_db.public_ip_address}:5432/${google_sql_database.admin_db.name}"
# }

# output "skeleton_db_url" {
#   sensitive = true
#   value = "postgresql://${google_sql_user.skeleton_users.name}:${google_sql_user.skeleton_users.password}@${google_sql_database_instance.timeslotter_skeleton_db.public_ip_address}:5432/${google_sql_database.skeleton_db.name}"
# }