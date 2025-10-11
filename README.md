# Timeslotter

**Timeslotter** is an application for creating reservation system pages built with **TypeScript** and **Turborepo**.
It provides a multi-tenant reservation app and an admin panel for configuration and management.

---

## Features

- Page general settings configuration (company name, contact details, color theme, home page content)
- Booking rules
- Service management (+ discounts for recurring reservations, extra requirement management)
- Employee management
- Notification settings (e-mail, SMS)
- Payment Gateway Settings

## Architecture

This monorepo contains two main applications:

- **Reservation App** – the core reservation system page that can be parameterized for various use cases (multi-tenant design).
- **Admin** – the configuration dashboard used to manage and customize reservation apps.

Overall architecture:

![Application Scheme](screenshots/application_scheme_1.png)

## Repository Structure

### `apps/`

Contains deployable applications (frontend and backend):

| Application              | Description                                       |
| ------------------------ | ------------------------------------------------- |
| `admin-client`           | Frontend of the Admin Panel (Next.js)             |
| `admin-server`           | Backend of the Admin Panel (Nest.js + Prisma)     |
| `reservation-app-client` | Frontend of the Reservation App (Next.js)         |
| `reservation-app-server` | Backend of the Reservation App (Nest.js + Prisma) |

### `packages/`

Contains shared libraries and configurations used across multiple apps:

- `cryptography` – encryption and decryption utilities
- `date-utils` – helper functions for date operations
- `db-admin` / `db-reservation-app` – Prisma configurations for both databases
- `e2e-tests` – Playwright end-to-end tests
- `email-templates` – React Email templates for reservation notifications
- `eslint-config`, `tailwind-config`, `typescript-config` – shared configurations
- `ui` – shared React UI components (Shadcn UI)
- `validation-schemas` – Zod schemas for type-safe validation and API communication

### `terraform/`

Contains Terraform configuration for deploying the full infrastructure to Google Cloud Platform (GCP).

Infrastructure overview:

![Infrastructure Diagram](screenshots/gcp_c4_diagram.png)

## Local Development Setup

### Prerequisites

- **Node.js** ≥ 20
- **pnpm** ≥ 10
- **PostgreSQL** ≥ 15
- **Docker**
- **Terraform** (optional, for GCP deployment)

### Installation Steps

1. Install dependencies

   ```bash
   pnpm install
   ```

2. Create environment files

   For each app from `apps` directory, create a `.env` file.
   Also create `.env` files for `db-admin` and `db-reservation-app` packages.  
   (See each module’s README)

3. Generate Prisma types

   ```bash
   pnpm db:generate
   ```

4. Start development mode
   ```bash
   pnpm dev
   ```

## Running with Docker

You can also run the entire system using Docker.

1. Create `.env.docker` files for each app (as described in their READMEs).
2. Build and start all containers:
   ```bash
   docker-compose up -d --build
   ```
3. To build only one app:
   ```bash
   docker-compose up -d --build <app_name>
   ```
4. Container management commands:
   ```bash
   docker-compose up       # start containers
   docker-compose stop     # stop containers
   docker-compose down     # remove containers
   ```

> **Note**  
> Ensure that `entrypoint.sh` in `admin-server` and `reservation-app-server` uses **LF** line endings.  
> Without this, Docker may throw an error that the script cannot be found.

## Cloud Deployment (GCP)

The project is ready for deploymen to Google Cloud Platform via Terraform.

1. Create a `terraform.tfvars` file\*in the `terraform/` directory with the following variables:

   ```hcl
   admin_backend_base_url           = "known_after_first_apply"
   admin_frontend_base_url          = "known_after_first_apply"
   reservation_app_backend_base_url = "known_after_first_apply"
   reservation_app_frontend_base_url = "known_after_first_apply"

   secret_data = <<-EOT
       DATABASE_URL=
       RESERVATION_APP_DATABASE_URL=
       RESERVATION_APP_DATABASE_USER=
       RESERVATION_APP_DATABASE_PASSWORD=
       RESERVATION_APP_DATABASE_HOST=
       RESERVATION_APP_DATABASE_PORT=
       RESERVATION_APP_DATABASE_NAME=
       ADMIN_JWT_SECRET=
       RESERVATION_APP_JWT_SECRET=
       ENCRYPTION_KEY=
       ENCRYPTION_ALGORITHM=
       ADMIN_FRONTEND_BASE_URL=known_after_first_apply
       ADMIN_BACKEND_BASE_URL=known_after_first_apply
       RESERVATION_APP_BACKEND_URL=known_after_first_apply
       FRONTEND_BASE_URL=known_after_first_apply
       GOOGLE_CLIENT_ID=
       GOOGLE_CLIENT_SECRET=
       GOOGLE_REDIRECT_URL=
       GOOGLE_REDIRECT_URL_CLIENT_REACT=
       GCP_RESERVATION_APP_CONNECTION_NAME=
       NODE_ENV=production
   EOT

   admin_db_password =
   reservation_app_db_password =
   ```

2. Apply infrastructure

   ```bash
   cd terraform
   terraform apply
   ```

3. Build the Docker image for each app following the pattern:

   ```bash
   docker build -f apps/<app_name>/Dockerfile -t <app_name> .
   ```

4. Tag and push images to Artifact Registry
   ```bash
   docker tag <app_name> europe-west1-docker.pkg.dev/<GCP_PROJECT_NAME>/timeslotter-ar/<app_name>
   docker push europe-west1-docker.pkg.dev/<GCP_PROJECT_NAME>/timeslotter-ar/<app_name>
   ```

Once completed, Terraform will provision the full cloud infrastructure as shown in the diagram below:

![infrastructure-diagram](screenshots/gcp_c4_diagram.png)

## Tech Stack

- **Language:** TypeScript
- **Frontend:** Next.js, Tailwind CSS, Shadcn UI
- **Backend:** Nest.js, Prisma, PostgreSQL
- **Infrastructure:** Docker, Terraform (GCP)
- **Testing:** Playwright (E2E)
- **Email notifications:** React Email (templates), Nodemailer
- **SMS notifications:** Twilio
- **Payment Gateway:** Stripe
