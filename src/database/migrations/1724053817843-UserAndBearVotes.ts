import { MigrationInterface, QueryRunner } from "typeorm";

export class UserAndBearVotes1724053817843 implements MigrationInterface {
    name = 'UserAndBearVotes1724053817843'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "Users" ("UUID" uuid NOT NULL DEFAULT uuid_generate_v4(), "CreatedAt" TIMESTAMP NOT NULL DEFAULT now(), "DeviceID" character varying NOT NULL, "NotificationToken" character varying, "Radius" integer NOT NULL DEFAULT '1000', "AlertsEnabled" boolean NOT NULL DEFAULT false, CONSTRAINT "UQ_4d380c850292480e83189d88d7e" UNIQUE ("DeviceID"), CONSTRAINT "PK_4e28932896b523d73b45317f416" PRIMARY KEY ("UUID"))`);
        await queryRunner.query(`CREATE TABLE "BearVotes" ("UUID" uuid NOT NULL DEFAULT uuid_generate_v4(), "BearUUID" uuid NOT NULL, "UserUUID" uuid NOT NULL, "ThumbsUp" boolean NOT NULL, "CreatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_b63e846094da80cd38c3e974a10" PRIMARY KEY ("UUID"))`);
        await queryRunner.query(`ALTER TABLE "BearVotes" ADD CONSTRAINT "FK_988d02d4aa5825c209339af2a6a" FOREIGN KEY ("BearUUID") REFERENCES "Bears"("UUID") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "BearVotes" ADD CONSTRAINT "FK_590462454b8e111c5c81d369e9c" FOREIGN KEY ("UserUUID") REFERENCES "Users"("UUID") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "BearVotes" DROP CONSTRAINT "FK_590462454b8e111c5c81d369e9c"`);
        await queryRunner.query(`ALTER TABLE "BearVotes" DROP CONSTRAINT "FK_988d02d4aa5825c209339af2a6a"`);
        await queryRunner.query(`DROP TABLE "BearVotes"`);
        await queryRunner.query(`DROP TABLE "Users"`);
    }

}
