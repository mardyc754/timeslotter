# Timeslotter Admin Client

The client side of the configuration dashboard used to manage and customize reservation apps built with Next.js.

## Preview

![Home page](../../screenshots/admin_home_page.png)

![Admin panel home page](../../screenshots/admin_panel_home.png)

![Services](../../screenshots/admin_service_table.png)

![Booking rules](../../screenshots/admin_booking_rules.png)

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

By default, the project should be run on port 3001.

## To build the project

Before building the project make sure that `.env.docker` contains correct environment variables.

Then run the following command from repository root:

```bash
docker-compose up -d --build reservation-app-client
```
