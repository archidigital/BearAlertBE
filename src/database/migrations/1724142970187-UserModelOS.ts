import { MigrationInterface, QueryRunner } from "typeorm";

export class UserModelOS1724142970187 implements MigrationInterface {
    name = 'UserModelOS1724142970187'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Users" ADD "OS" character varying NOT NULL DEFAULT 'ios'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "Users" DROP COLUMN "OS"`);
    }

}
