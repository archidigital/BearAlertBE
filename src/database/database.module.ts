import { DataSource, DataSourceOptions } from "typeorm";
import { CONFIG_POSTGRES, ENVIRONMENT } from "../application/config/environment";
import { SeederOptions } from "typeorm-extension";

// https://www.postgresql.org/docs/10/errcodes-appendix.html
export enum DBErrorCode {
    "unique_violation" = "23505"
}

export class DatabaseModule {
    private static _dataSource: DataSource;

    public static OPTIONS: DataSourceOptions & SeederOptions = {
        type: "postgres",
        host: CONFIG_POSTGRES.host,
        port: CONFIG_POSTGRES.port,
        username: CONFIG_POSTGRES.user,
        password: CONFIG_POSTGRES.password,
        database: CONFIG_POSTGRES.database,
        migrations: [

        ],
        logging: false,
        ssl: ENVIRONMENT === "production",
        entities: [
        ],
        seeds: []
    };

    public constructor(options: DataSourceOptions) {
        DatabaseModule._dataSource = new DataSource(options);
    }

    public static get dataSource(): DataSource {
        return this._dataSource;
    }

    public async initializeDataSource(): Promise<DataSource> {
        return await DatabaseModule._dataSource.initialize();
    }
}

export const AppDataSource = new DataSource(DatabaseModule.OPTIONS);
