import { MigrationInterface, QueryRunner } from "typeorm";

export class BearVotesUserUnique1724061142152 implements MigrationInterface {
    name = 'BearVotesUserUnique1724061142152'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_9b42e5520433abe26703895d1b" ON "BearVotes" ("UserUUID", "BearUUID") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_9b42e5520433abe26703895d1b"`);
    }

}
