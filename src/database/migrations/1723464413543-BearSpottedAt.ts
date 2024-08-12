import { MigrationInterface, QueryRunner } from "typeorm";

export class BearSpottedAt1723464413543 implements MigrationInterface {
    name = 'BearSpottedAt1723464413543'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Bears" ADD "SpottedAt" TIMESTAMP WITH TIME ZONE NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Bears" DROP COLUMN "SpottedAt"`);
    }

}
