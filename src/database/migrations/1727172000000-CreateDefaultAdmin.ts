/* eslint-disable prettier/prettier */
import { MigrationInterface, QueryRunner } from 'typeorm';
import * as bcrypt from 'bcryptjs';

export class CreateDefaultAdmin1727172000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Hash the default admin password
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // Insert default admin user
    await queryRunner.query(`
      INSERT INTO users (id, email, password, role, created_at, updated_at)
      VALUES (
        gen_random_uuid(),
        'admin@archeryclub.com',
        '${hashedPassword}',
        'ADMIN',
        NOW(),
        NOW()
      )
      ON CONFLICT (email) DO NOTHING;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove the default admin user
    await queryRunner.query(`
      DELETE FROM users WHERE email = 'admin@archeryclub.com';
    `);
  }
}