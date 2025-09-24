/* eslint-disable prettier/prettier */
import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateProfilesTableStructure1727210000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Drop existing foreign key and index
    await queryRunner.query(`
      ALTER TABLE profiles DROP CONSTRAINT IF EXISTS "FK_profiles_userId";
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_profiles_userId";
    `);

    // Drop all existing columns except id and userId
    await queryRunner.query(`
      ALTER TABLE profiles 
      DROP COLUMN IF EXISTS "firstName",
      DROP COLUMN IF EXISTS "lastName",
      DROP COLUMN IF EXISTS "dateOfBirth",
      DROP COLUMN IF EXISTS "phoneNumber",
      DROP COLUMN IF EXISTS "address",
      DROP COLUMN IF EXISTS "city",
      DROP COLUMN IF EXISTS "state",
      DROP COLUMN IF EXISTS "postalCode",
      DROP COLUMN IF EXISTS "country",
      DROP COLUMN IF EXISTS "emergencyContactName",
      DROP COLUMN IF EXISTS "emergencyContactPhone",
      DROP COLUMN IF EXISTS "yearsOfExperience",
      DROP COLUMN IF EXISTS "preferredBowType",
      DROP COLUMN IF EXISTS "dominantHand",
      DROP COLUMN IF EXISTS "bio",
      DROP COLUMN IF EXISTS "createdAt",
      DROP COLUMN IF EXISTS "updatedAt";
    `);

    // Rename userId to user_id
    await queryRunner.query(`
      ALTER TABLE profiles RENAME COLUMN "userId" TO "user_id";
    `);

    // Add all new columns
    await queryRunner.query(`
      ALTER TABLE profiles
      ADD COLUMN first_name VARCHAR,
      ADD COLUMN last_name VARCHAR,
      ADD COLUMN dob DATE,
      ADD COLUMN gender VARCHAR,
      ADD COLUMN phone VARCHAR,
      ADD COLUMN address TEXT,
      ADD COLUMN city VARCHAR,
      ADD COLUMN postal_code VARCHAR,
      ADD COLUMN school_name VARCHAR,
      ADD COLUMN school_address TEXT,
      ADD COLUMN school_head VARCHAR,
      ADD COLUMN height_cm INTEGER,
      ADD COLUMN weight_kg DECIMAL(5,2),
      ADD COLUMN blood_type VARCHAR(10),
      ADD COLUMN emergency_contact VARCHAR,
      ADD COLUMN contact_address TEXT,
      ADD COLUMN contact_phone VARCHAR,
      ADD COLUMN contact_email VARCHAR,
      ADD COLUMN contact_relation VARCHAR,
      ADD COLUMN date_joined DATE,
      ADD COLUMN date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      ADD COLUMN date_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
    `);

    // Create unique index on user_id
    await queryRunner.query(`
      CREATE UNIQUE INDEX "IDX_profiles_user_id" ON profiles ("user_id");
    `);

    // Recreate foreign key constraint
    await queryRunner.query(`
      ALTER TABLE profiles 
      ADD CONSTRAINT "FK_profiles_user_id" 
      FOREIGN KEY ("user_id") REFERENCES users(id) 
      ON DELETE CASCADE ON UPDATE CASCADE;
    `);

    // Create trigger to update date_updated on row updates
    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION update_date_updated_column()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.date_updated = CURRENT_TIMESTAMP;
        RETURN NEW;
      END;
      $$ language 'plpgsql';
    `);

    await queryRunner.query(`
      CREATE TRIGGER update_profiles_date_updated
      BEFORE UPDATE ON profiles
      FOR EACH ROW
      EXECUTE FUNCTION update_date_updated_column();
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop trigger and function
    await queryRunner.query(`
      DROP TRIGGER IF EXISTS update_profiles_date_updated ON profiles;
    `);
    await queryRunner.query(`
      DROP FUNCTION IF EXISTS update_date_updated_column();
    `);

    // Drop foreign key and index
    await queryRunner.query(`
      ALTER TABLE profiles DROP CONSTRAINT IF EXISTS "FK_profiles_user_id";
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_profiles_user_id";
    `);

    // Drop all new columns
    await queryRunner.query(`
      ALTER TABLE profiles
      DROP COLUMN IF EXISTS first_name,
      DROP COLUMN IF EXISTS last_name,
      DROP COLUMN IF EXISTS dob,
      DROP COLUMN IF EXISTS gender,
      DROP COLUMN IF EXISTS phone,
      DROP COLUMN IF EXISTS address,
      DROP COLUMN IF EXISTS city,
      DROP COLUMN IF EXISTS postal_code,
      DROP COLUMN IF EXISTS school_name,
      DROP COLUMN IF EXISTS school_address,
      DROP COLUMN IF EXISTS school_head,
      DROP COLUMN IF EXISTS height_cm,
      DROP COLUMN IF EXISTS weight_kg,
      DROP COLUMN IF EXISTS blood_type,
      DROP COLUMN IF EXISTS emergency_contact,
      DROP COLUMN IF EXISTS contact_address,
      DROP COLUMN IF EXISTS contact_phone,
      DROP COLUMN IF EXISTS contact_email,
      DROP COLUMN IF EXISTS contact_relation,
      DROP COLUMN IF EXISTS date_joined,
      DROP COLUMN IF EXISTS date_created,
      DROP COLUMN IF EXISTS date_updated;
    `);

    // Rename user_id back to userId
    await queryRunner.query(`
      ALTER TABLE profiles RENAME COLUMN "user_id" TO "userId";
    `);

    // Recreate original columns (basic restoration)
    await queryRunner.query(`
      ALTER TABLE profiles
      ADD COLUMN "firstName" VARCHAR,
      ADD COLUMN "lastName" VARCHAR,
      ADD COLUMN "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      ADD COLUMN "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
    `);
  }
}