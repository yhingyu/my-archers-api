# Docker PostgreSQL Setup

This project includes a Docker Compose configuration to run PostgreSQL locally for development.

## Quick Start

1. **Start the database**:
   ```bash
   docker-compose up -d
   ```

2. **Stop the database**:
   ```bash
   docker-compose down
   ```

3. **Stop and remove volumes** (deletes all data):
   ```bash
   docker-compose down -v
   ```

## Services Included

### PostgreSQL Database
- **Port**: 5432
- **Database**: archers_db
- **Username**: postgres
- **Password**: password
- **Container**: archers_postgres

### pgAdmin (Database Management UI)
- **URL**: http://localhost:8080
- **Email**: admin@archers.com
- **Password**: admin123

## Configuration

The database configuration matches your `.env` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=archers_db
```

## Data Persistence

- Database data is persisted in Docker volume `postgres_data`
- pgAdmin settings are persisted in Docker volume `pgadmin_data`
- Data survives container restarts unless volumes are explicitly removed

## Initial Setup

The `init-db/` directory contains SQL scripts that run when the database starts for the first time:
- `01-init.sql`: Creates extensions and types needed for the application

## Connecting from Your App

Your NestJS application will automatically connect to the Docker PostgreSQL when you:
1. Start the Docker containers: `docker-compose up -d`
2. Start your NestJS app: `npm run start:dev`

## Accessing pgAdmin

1. Go to http://localhost:8080
2. Login with admin@archers.com / admin123
3. Add a new server connection:
   - Host: postgres (container name)
   - Port: 5432
   - Database: archers_db
   - Username: postgres
   - Password: password

## Useful Commands

```bash
# View running containers
docker-compose ps

# View logs
docker-compose logs postgres
docker-compose logs pgadmin

# Restart services
docker-compose restart

# Update to latest images
docker-compose pull
docker-compose up -d
```