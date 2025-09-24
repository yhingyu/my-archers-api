/* eslint-disable prettier/prettier */
import { DataSource } from 'typeorm';

async function resetProfiles() {
  // Create a new DataSource instance
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'archers_db',
  });

  try {
    await dataSource.initialize();
    console.log('Connected to database');

    // Drop the profiles table if it exists
    await dataSource.query('DROP TABLE IF EXISTS profiles CASCADE;');
    console.log('Profiles table dropped successfully');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await dataSource.destroy();
    console.log('Database connection closed');
  }
}

resetProfiles().catch(console.error);