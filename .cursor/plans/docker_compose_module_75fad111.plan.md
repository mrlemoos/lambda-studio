---
name: Docker Compose Module
overview: Generate a new Nx library at tools/docker for Docker Compose configuration compatible with OrbStack, without build or test targets.
todos:
  - id: generate-lib
    content: Run nx generator to create @lambda-studio/docker library in tools/docker
    status: completed
  - id: create-docker-compose
    content: Create docker-compose.yaml with Postgres and MinIO services
    status: completed
  - id: configure-nx-targets
    content: Add up and down Nx targets to package.json
    status: completed
  - id: verify-structure
    content: Verify generated structure and test up/down commands
    status: completed
isProject: false
---

# Generate Docker Compose Module

## Overview

Create a new Nx library module at `tools/docker` named `@lambda-studio/docker` to house Docker Compose configuration files for Postgres and MinIO services. The module will be configured without build or test steps and will include Nx targets to manage container lifecycle (up/down). The configuration will use the latest stable Docker Compose format (v3.8) compatible with OrbStack.

## Implementation Steps

### 1. Generate the Nx Library

Run the Nx generator command to create the library:

```sh
nx g @nx/js:lib @lambda-studio/docker --directory tools/docker --bundler=none --unitTestRunner=none
```

**Generator options:**

- `--directory tools/docker` - Creates the library in the tools/ directory following your workspace structure
- `--bundler=none` - Prevents generation of build configuration (no build target)
- `--unitTestRunner=none` - Prevents generation of test configuration (no test target)

The generator will create the following structure:

- `tools/docker/` - Root directory
- `tools/docker/package.json` - Package configuration
- `tools/docker/src/` - Source files directory
- `tools/docker/tsconfig.json` - TypeScript configuration
- `tools/docker/README.md` - Documentation

### 2. Configure Docker Compose Files

Create Docker Compose configuration file in the generated module:

**File: `tools/docker/docker-compose.yaml**`

Use Docker Compose file format version 3.8 with the following services:

**Postgres Service:**

- Image: `postgres:16-alpine` (latest stable)
- Container name: `lambda-studio-postgres`
- Environment variables:
  - `POSTGRES_USER=postgres`
  - `POSTGRES_PASSWORD=postgres`
  - `POSTGRES_DB=lambda_studio`
- Port mapping: `5432:5432`
- Volume for data persistence
- Health check configuration

**MinIO Service:**

- Image: `minio/minio:latest`
- Container name: `lambda-studio-minio`
- Command: `server /data --console-address ":9001"`
- Environment variables:
  - `MINIO_ROOT_USER=minioadmin`
  - `MINIO_ROOT_PASSWORD=minioadmin`
- Port mappings:
  - `9000:9000` (API)
  - `9001:9001` (Console)
- Volume for data persistence
- Health check configuration

**Docker Compose Version Compatibility:**
OrbStack v2.0.5 includes Docker Compose 2.30.4, which fully supports:

- Compose file format version 3.8 (recommended for production)
- All standard Docker Compose features
- OrbStack-specific features like automatic domain names

### 3. Configure Nx Targets in package.json

Modify the generated `package.json` to add custom Nx targets for managing Docker containers:

**Nx Target: `up**`

- Executor: `nx:run-commands`
- Command: `docker compose up -d`
- Working directory: `tools/docker`
- Description: Start all Docker containers in detached mode

**Nx Target: `down**`

- Executor: `nx:run-commands`
- Command: `docker compose down`
- Working directory: `tools/docker`
- Description: Stop and remove all Docker containers

**Nx Target: `logs**` (bonus)

- Executor: `nx:run-commands`
- Command: `docker compose logs -f`
- Working directory: `tools/docker`
- Description: Follow container logs

These targets will be added to the `nx` section of `package.json`, allowing commands like:

- `nx run @lambda-studio/docker:up`
- `nx run @lambda-studio/docker:down`
- `nx run @lambda-studio/docker:logs`

### 4. Workspace Integration

The library will be automatically registered in:

- `pnpm-workspace.yaml` (tools/ already configured)
- Nx project graph (via automatic project detection)
- No additional Nx configuration needed since there are no build/test targets to configure

## Expected Results

After generation, the workspace will have:

- New directory: `tools/docker/`
- New package: `@lambda-studio/docker`
- Docker Compose configuration with Postgres and MinIO services
- Nx targets for container management:
  - `nx run @lambda-studio/docker:up` - Start containers
  - `nx run @lambda-studio/docker:down` - Stop containers
  - `nx run @lambda-studio/docker:logs` - View container logs
- No build or test targets (as requested)
- Full integration with the Nx workspace and pnpm workspace

## Service Details

### Postgres

- **Access URL:** `postgresql://postgres:postgres@localhost:5432/lambda_studio`
- **Console:** Use any Postgres client (psql, pgAdmin, TablePlus, etc.)
- **Data persistence:** Mounted volume ensures data survives container restarts

### MinIO

- **API Endpoint:** `http://localhost:9000`
- **Console URL:** `http://localhost:9001`
- **Credentials:**
  - Username: `minioadmin`
  - Password: `minioadmin`
- **S3-compatible:** Can be used with AWS SDK or any S3-compatible client

## Notes

- The `tools/` directory already exists and is configured in `pnpm-workspace.yaml`
- The library will not have build or test targets, making it suitable for configuration-only purposes
- Docker Compose files are version controlled alongside the monorepo
- OrbStack will automatically handle networking and domain names
- All services include health checks for proper startup coordination
- Data volumes ensure persistence across container restarts
- Default credentials are suitable for local development only
