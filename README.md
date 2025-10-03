# Timeslotter

The application for creating reservation systems written with TypeScript and Turborepo.

## Architecture

The system created within this repository consists of two applications:

- Reservation app - the "skeleton" of the reservation system app that can be parametrized depending on needs. For creating that app, the multi-tenant approach was used.
- Admin panel - the configurator app which provides configuration for the created reservation app.

## Repository structure

### `apps` directory

The `apps` directory contains the applications that can be built and deployed on production environment:

- `admin-client` - the client side of the admin panel app
- `admin-server` - the server side of the admin panel app
- `reservation-app-client` - the client side of the reservation app
- `reservation-app-server` - the server side of the reservation app

Both client apps are written using Next.js while the server apps use Nest.js along with Prisma.

### `packages` directory

The `packages` directory consists of libraries that can be used simultaneously by multiple apps at once:

- `cryptography` - functions for encoding and decoding sensitive data
- `date-utils` - functions for working with dates
- `db-admin` - Prisma configuration of admin app database
- `db-reservation-app` - the same as one above but for reservation app
- `e2e-tests` - end-to-end tests of whole system written in Playwright
- `email-templates` - email templates of reservation events written with React Email
- `eslint-config` - ESLint configurations
- `tailwind-config` - Tailwind CSS config along with default app styles
- `typescript-config` - TypeScript configuration depending of used framework (Next.js, Nest.js)
- `ui` - React components from Shadcn UI used in both frontend apps
- `validation-schemas` - Zod schemas used for handling the type correctness during editing forms and fetching/sending data between apps

### `terraform` directory

The `terraform` directory contains the Terraform configuration of the system infrastructure that can be deployed to Google Cloud Platform that looks like on the screenshot below:

## Project setup

Before running the project, make sure that following dependencies are installed:

- `node`: >= 20
- `pnpm`: >= 10
- Docker
- PostgreSQL

From the repository root, run following command to install all needed dependencies:

```
pnpm install
```
