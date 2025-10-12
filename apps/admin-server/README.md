# Timeslotter Admin Server

The server side of the configuration dashboard used to manage and customize reservation apps built with Nest.js and Prisma.

## To run the project

1. Configure environment variables

- **For development** - Create `.env` file and fill it based on the `.env.local.example` file,
- **For Docker** - Create `.env.docker` file and fill it based on the `.env.docker.example`

2. Install dependencies

```bash
pnpm install
```

3. Run migrations in `db-admin` and `db-reservation-app` packages and fill databases with lookup data:

```bash
# run migrations (development)
pnpm prisma migrate dev

# run migrations (production)
pnpm prisma migrate deploy

# seed data
pnpm prisma db-seed
```

> **Note**  
> The command `pnpm prisma migrate dev` should perform seeding automatically, so no need to run `pnpm prisma db-seed` command then

4. Run development server

```bash
pnpm dev
```

By default, the project should be run on port 8081.

## To build the project

Before building the project make sure that `.env.docker` contains correct environment variables.

Then run the following command from repository root:

```bash
docker-compose up -d --build admin-server
```
