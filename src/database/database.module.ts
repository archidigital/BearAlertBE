import { DataSource, DataSourceOptions } from "typeorm";
import { CONFIG_POSTGRES, ENVIRONMENT } from "../application/config/environment";
import { SeederOptions } from "typeorm-extension";
import { BearModel } from "./models/bear/bear.model";
import { BearModel1723457779910 } from "./migrations/1723457779910-BearModel";
import { BearSpottedAt1723464413543 } from "./migrations/1723464413543-BearSpottedAt";
import { UserModel } from "./models/user/user.model";
import { BearVoteModel } from "./models/bear/bear-votes.model";
import { UserAndBearVotes1724053817843 } from "./migrations/1724053817843-UserAndBearVotes";
import { BearVotesUserUnique1724061142152 } from "./migrations/1724061142152-BearVotesUserUnique";
import { BearUserUid1724062029421 } from "./migrations/1724062029421-BearUserUid";
import { UserModelOS1724142970187 } from "./migrations/1724142970187-UserModelOS";
import { BearImageSource1724235919539 } from "./migrations/1724235919539-BearImageSource";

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
            BearModel1723457779910,
            BearSpottedAt1723464413543,
            UserAndBearVotes1724053817843,
            BearVotesUserUnique1724061142152,
            BearUserUid1724062029421,
            UserModelOS1724142970187,
            BearImageSource1724235919539
        ],
        logging: false,
        entities: [
            BearModel,
            UserModel,
            BearVoteModel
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
