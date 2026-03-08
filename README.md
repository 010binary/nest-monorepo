# FortPulse Backend v2

A NestJS monorepo backend powering the FortPulse platform, managed with pnpm workspaces. It consists of three independent API applications that share common libraries for database access, validation, and shared utilities.

---

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Installing Packages](#installing-packages)
- [Environment Variables](#environment-variables)
- [Applications](#applications)
- [Shared Libraries](#shared-libraries)
- [Available Scripts](#available-scripts)
- [Database & Migrations](#database--migrations)

---

## Architecture Overview

```
fortpulse-backend-v2/
├── apps/
│   ├── back-office-core        # Back-office admin API         (port 3000)
│   ├── customer-panel-core     # Customer-facing panel API     (port 4000)
│   └── mobile-core             # Mobile API                    (port 6000)
└── shared/
    ├── common                  # Shared DTOs, pipes, filters, interfaces
    └── database                # TypeORM + PostgreSQL module & migrations
```

All apps are independently deployable NestJS services. Shared code lives in `shared/` and is consumed via workspace path aliases (`@fortpulse/common`, `@fortpulse/database`).

---

## Project Structure

```
.
├── apps/
│   ├── back-office-core/
│   ├── customer-panel-core/
│   └── mobile-core/
├── shared/
│   ├── common/
│   │   └── src/
│   │       ├── dto/            # Shared DTOs (address, pagination, phone, etc.)
│   │       ├── filters/        # Global exception filters
│   │       ├── interfaces/     # Shared TypeScript interfaces
│   │       └── pipes/          # Global validation pipes
│   └── database/
│       └── src/
│           ├── config/         # Env validation (Joi)
│           ├── entities/       # TypeORM entities
│           ├── migrations/     # Generated migration files
│           ├── data-source.ts  # TypeORM DataSource (CLI use)
│           └── database.module.ts
├── tsconfig.base.json
├── pnpm-workspace.yaml
└── package.json
```

---

## Prerequisites

| Tool       | Version |
| ---------- | ------- |
| Node.js    | >= 20   |
| pnpm       | >= 8    |
| PostgreSQL | >= 14   |

Install pnpm if not already available:

```bash
npm install -g pnpm
```

---

## Getting Started

**1. Install dependencies**

```bash
pnpm install
```

**2. Set up environment variables**

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

See [Environment Variables](#environment-variables) for all required keys.

**3. Run database migrations**

```bash
pnpm db:migration:run
```

**4. Start an application in development mode**

```bash
# Back-office API
pnpm --filter back-office-core start:dev

# Customer panel API
pnpm --filter customer-panel-core start:dev

# Mobile API
pnpm --filter mobile-core start:dev
```

Or start all three concurrently:

```bash
pnpm start:all
```

---

## Installing Packages

This monorepo uses **pnpm workspaces**. Always use pnpm — never npm or yarn — to avoid lockfile conflicts.

### Install all workspace dependencies

Run this from the monorepo root after cloning or pulling changes. It installs dependencies for every app and library at once:

```bash
pnpm install
```

### Add a dependency to a specific app or library

Use the `--filter` flag with the package name defined in its `package.json`.

```bash
# Add a runtime dependency
pnpm --filter <package-name> add <dependency>

# Add a dev dependency
pnpm --filter <package-name> add -D <dependency>

# Add Package to all apps
pnpm --filter "./apps/**" add <dependency>

# Add Package to all repo
pnpm -r add <dependency>
```

**Examples:**

```bash
# Add axios to the mobile API
pnpm --filter mobile-core add axios

# Add a dev dependency to the customer panel API
pnpm --filter customer-panel-core add -D @types/multer

# Add a dependency to the shared database library
pnpm --filter @fortpulse/database add typeorm-extension
```

### Add a dependency to the monorepo root

Root-level dependencies are typically shared dev tooling (linters, formatters, etc.):

```bash
# Add a dev dependency at the root
pnpm add -D -w <dependency>

# Example
pnpm add -D -w eslint-plugin-import
```

> The `-w` flag (shorthand for `--workspace-root`) is required when adding to the root from within the repo, to prevent accidental root installs.

### Add a workspace library as a dependency

To use a local library (e.g. `@fortpulse/common`) inside an app, reference it with the `workspace:*` protocol:

```bash
pnpm --filter mobile-core add @fortpulse/common@workspace:*
```

This is already configured for all apps in this repo — you only need this when wiring up a new app or library.

### Remove a dependency

```bash
pnpm --filter <package-name> remove <dependency>
```

---

## Environment Variables

Create a `.env` file in the **monorepo root**. All apps and the database library read from this file.

```env
NODE_ENV=development        # development | production | test

# PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=fortpulse
```

The database library validates these at startup using Joi and will exit with a descriptive error if any required variable is missing.

---

## Applications

### `back-office-core` — Port `3000`

Admin/back-office API. Used internally for platform management.

```bash
pnpm --filter back-office-core start:dev
```

### `customer-panel-core` — Port `4000`

Customer-facing API for the web panel.

```bash
pnpm --filter customer-panel-core start:dev
```

### `mobile-core` — Port `6000`

API consumed by mobile clients. Applies global validation pipes and exception filters from `@fortpulse/common`.

```bash
pnpm --filter mobile-core start:dev
```

---

## Shared Libraries

### `@fortpulse/common`

Reusable building blocks shared across all apps:

| Export        | Description                                                    |
| ------------- | -------------------------------------------------------------- |
| `dto/`        | `AddressDto`, `PaginationDto`, `PhoneNumberDto`, `ApiQueryDto` |
| `pipes/`      | `createValidationPipe()` — class-validator powered global pipe |
| `filters/`    | `ValidationExceptionFilter` — consistent error response format |
| `interfaces/` | `UploadedFile` and other shared interfaces                     |

### `@fortpulse/database`

Plug-and-play database module using TypeORM + PostgreSQL:

- `DatabaseModule.forRoot()` — registers TypeORM globally with config-driven connection options
- `AppDataSource` — TypeORM `DataSource` instance used by the CLI for migrations
- Entities: `User`

---

## Available Scripts

All scripts are run from the **monorepo root**.

### Build

```bash
pnpm build:all                         # Build all packages and apps
pnpm --filter <app-name> build         # Build a specific app
```

### Development

```bash
pnpm start:all                         # Start all three apps concurrently
pnpm start:back-office-core            # Start back-office-core
pnpm start:customer-panel-core         # Start customer-panel-core
pnpm start:mobile-core                 # Start mobile-core
```

### Testing

```bash
pnpm test:all                          # Run tests across all packages
pnpm --filter <app-name> test          # Run tests for a specific app
pnpm --filter <app-name> test:cov      # Run tests with coverage
```

### Linting

```bash
pnpm lint:all                          # Lint all packages
pnpm --filter <app-name> lint          # Lint a specific app
```

---

## Database & Migrations

Migrations are managed via TypeORM CLI, scoped to the `@fortpulse/database` library.

### Generate a migration

Compares the current entity definitions against the database schema and generates a diff migration:

```bash
pnpm db:migration:generate --name=MigrationName
```

The file will be created at `shared/database/src/migrations/<timestamp>-MigrationName.ts`.

### Run pending migrations

```bash
pnpm db:migration:run
```

### Revert the last migration

```bash
pnpm db:migration:revert
```

### Create a blank migration

```bash
pnpm db:migration:create --name=MigrationName
```

> All migration commands require the database to be running and the `.env` file to be configured correctly.
