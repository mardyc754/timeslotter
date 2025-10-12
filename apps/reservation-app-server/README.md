# Timeslotter Reservation App Server

The server side of the base for reservation system page built with Nest.js and Prisma.

## To run the project

1. Configure environment variables

- **For development** - Create `.env` file and fill it based on the `.env.local.example` file,
- **For Docker** - Create `.env.docker` file and fill it based on the `.env.docker.example`

2. Install dependencies

```bash
pnpm install
```

3. Run development server

```bash
pnpm dev
```

By default, the project should be run on port 8080.

## To build the project

Before building the project make sure that `.env.docker` contains correct environment variables.

Then run the following command from repository root:

```bash
docker-compose up -d --build reservation-app-server
```
