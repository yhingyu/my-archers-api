-- Initial database setup for Archers API
-- This file will be executed when the PostgreSQL container starts for the first time

-- Create extension for UUID generation (if not already available)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create the role enum type
DO $$ BEGIN
    CREATE TYPE user_role_enum AS ENUM ('ADMIN', 'COACH', 'ARCHER');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Note: Tables will be created automatically by TypeORM when the app starts
-- Default admin user will be created by the seeding service on first app startup

-- Additional database setup can be added here if needed