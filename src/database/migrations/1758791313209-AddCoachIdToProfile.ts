/* eslint-disable prettier/prettier */
import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCoachIdToProfile1758791313209 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Add coach_id column to profiles table with UUID type
        await queryRunner.query(`
            ALTER TABLE "profiles" 
            ADD COLUMN "coach_id" uuid
        `);
        
        // Add foreign key constraint (optional - pointing to users table)
        await queryRunner.query(`
            ALTER TABLE "profiles" 
            ADD CONSTRAINT "FK_profiles_coach_id" 
            FOREIGN KEY ("coach_id") REFERENCES "users"("id") 
            ON DELETE SET NULL
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop foreign key constraint
        await queryRunner.query(`
            ALTER TABLE "profiles" 
            DROP CONSTRAINT "FK_profiles_coach_id"
        `);
        
        // Drop coach_id column
        await queryRunner.query(`
            ALTER TABLE "profiles" 
            DROP COLUMN "coach_id"
        `);
    }

}
