# db-reservation-app

This package contains Prisma schema for Reservation App's database

## Configuration

Before working with this package, create `.env` file and fill it based on the `.env.sample` file.

2. Install dependencies

```bash
pnpm install
```

3. Commands

```bash
# generate Prisma Client
pnpm db:generate

# run migrations
pnpm db:deploy

# seed data (for development and test only, on production this should be run only once, when creating a database)
pnpm prisma db seed
```
