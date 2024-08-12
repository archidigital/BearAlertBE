import { MigrationInterface, QueryRunner } from "typeorm";

export class BearModel1723457779910 implements MigrationInterface {
    name = 'BearModel1723457779910'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "Bears" ("UUID" uuid NOT NULL DEFAULT uuid_generate_v4(), "Description" text NOT NULL, "CreatedAt" TIMESTAMP NOT NULL DEFAULT now(), "Lat" numeric(8,6) NOT NULL, "Lng" numeric(8,6) NOT NULL, CONSTRAINT "PK_3c8951523b0454776028113b17f" PRIMARY KEY ("UUID"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "Bears"`);
    }

}
