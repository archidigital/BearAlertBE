import { Service } from "typedi";
import { UserInfo } from "../business/DTO/user/user.dto";
import { DataSource } from "typeorm";
import { DatabaseModule } from "../database/database.module";
import { UserModel } from "../database/models/user/user.model";

export interface IUserService {
    upsertUserInfo(userInfo: UserInfo): Promise<string>;
}

@Service()
export class UserService implements IUserService {
    private _dataSource: DataSource;

    constructor() {
        this._dataSource = DatabaseModule.dataSource;
    }

    public async upsertUserInfo(userInfo: UserInfo): Promise<string> {
        const user = new UserModel();
        user.DeviceID = userInfo.deviceId;

        const test = await this._dataSource.getRepository(UserModel).upsert(user, { conflictPaths: ["DeviceID"] });
        return test.identifiers[0].UUID;
    }
}