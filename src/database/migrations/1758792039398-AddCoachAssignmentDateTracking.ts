/* eslint-disable prettier/prettier */
import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCoachAssignmentDateTracking1758792039398 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Add date tracking columns for coach assignments
        await queryRunner.query(`
            ALTER TABLE "profiles" 
            ADD COLUMN "coach_assigned_date" timestamptz
        `);
        
        await queryRunner.query(`
            ALTER TABLE "profiles" 
            ADD COLUMN "coach_removed_date" timestamptz
        `);
        
        // Set coach_assigned_date for existing coach assignments
        await queryRunner.query(`
            UPDATE "profiles" 
            SET "coach_assigned_date" = NOW() 
            WHERE "coach_id" IS NOT NULL
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop date tracking columns
        await queryRunner.query(`
            ALTER TABLE "profiles" 
            DROP COLUMN "coach_assigned_date"
        `);
        
        await queryRunner.query(`
            ALTER TABLE "profiles" 
            DROP COLUMN "coach_removed_date"
        `);
    }

}
