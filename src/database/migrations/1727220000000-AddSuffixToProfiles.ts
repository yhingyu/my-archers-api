/* eslint-disable prettier/prettier */
import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSuffixToProfiles1727220000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add suffix column to profiles table
    await queryRunner.query(`
      ALTER TABLE profiles 
      ADD COLUMN suffix VARCHAR;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove suffix column from profiles table
    await queryRunner.query(`
      ALTER TABLE profiles 
      DROP COLUMN IF EXISTS suffix;
    `);
  }
}