import { MigrationInterface, QueryRunner } from "typeorm";

export class BearUserUid1724062029421 implements MigrationInterface {
    name = 'BearUserUid1724062029421'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Bears" ADD "CreatedByUUID" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "Bears" ADD CONSTRAINT "FK_4fdaa132739a1481fdaf0897d86" FOREIGN KEY ("CreatedByUUID") REFERENCES "Users"("UUID") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Bears" DROP CONSTRAINT "FK_4fdaa132739a1481fdaf0897d86"`);
        await queryRunner.query(`ALTER TABLE "Bears" DROP COLUMN "CreatedByUUID"`);
    }

}
