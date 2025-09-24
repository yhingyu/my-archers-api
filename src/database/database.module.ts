/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { SeedService } from './seeds/seed.service';
import { UsersModule } from '../users/users.module';
import { ProfilesModule } from '../profiles/profiles.module';

@Module({
  imports: [UsersModule, ProfilesModule],
  providers: [SeedService],
  exports: [SeedService],
})
export class DatabaseModule {}