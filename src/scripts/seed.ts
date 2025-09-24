/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SeedService } from '../database/seeds/seed.service';

async function runSeeds() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const seedService = app.get(SeedService);
  
  console.log('Running database seeds...');
  await seedService.onModuleInit();
  console.log('Database seeding completed!');
  
  await app.close();
}

runSeeds().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});