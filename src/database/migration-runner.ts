import { Migration } from "typeorm";
import { DatabaseModule } from "./database.module";

/**
 * Migration Runner Scripts (needs bundling beforehand)
 * Applying migrations: node .\bundle\migration.js apply
 * Undo last migration: node .\bundle\migration.js revert
 */

export class MigrationRunner {
    public async initializeDatabaseConnection(): Promise<void> {
        const dbModule = new DatabaseModule(DatabaseModule.OPTIONS);
        await dbModule.initializeDataSource();
    }
    public async runMigrations(): Promise<Migration[]> {
        return await DatabaseModule.dataSource.runMigrations();
    }
    public async undoLastMigration(): Promise<void> {
        await DatabaseModule.dataSource.undoLastMigration();
    }
}

async function main(): Promise<void> {
    const migrationRunner = new MigrationRunner();

    try {
        await migrationRunner.initializeDatabaseConnection();

        for (const arg of process.argv) {
            switch (arg) {
                case "apply":
                    {
                        const migrations = await migrationRunner.runMigrations();

                        console.log("No of migrations:", migrations.length);

                        for (const migration of migrations) {
                            console.log("Applied migration name:", migration.name);
                        }
                    }
                    break;
                case "revert":
                    {
                        await migrationRunner.undoLastMigration();
                        console.log("Undoed last migration");
                    }
                    break;
            }
        }
    } catch (e) {
        console.log("An error occured during migration-runner:", (e as Error).message);
        process.exit(1);
    }

    process.exit(0);
}

main();
