import { MigrationInterface, QueryRunner } from "typeorm";

export class BearImageSource1724235919539 implements MigrationInterface {
    name = 'BearImageSource1724235919539'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Bears" ADD "ImageSource" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Bears" DROP COLUMN "ImageSource"`);
    }

}
