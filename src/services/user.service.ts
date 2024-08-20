import { Service } from "typedi";
import { UserInfo, UserInfoDto } from "../business/DTO/user/user.dto";
import { DataSource } from "typeorm";
import { DatabaseModule } from "../database/database.module";
import { UserModel } from "../database/models/user/user.model";

export interface IUserService {
    upsertUserInfo(userInfo: UserInfo): Promise<string>;
    enableNotifications(userUid: string, token: string): Promise<boolean>;
    disableNotifications(userUid: string): Promise<boolean>;
    updateSettings(userUid: string, radius: number): Promise<boolean>;
    getUserInfo(userUid: string): Promise<UserInfoDto>;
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
        user.OS = userInfo.os;

        const test = await this._dataSource.getRepository(UserModel).upsert(user, { conflictPaths: ["DeviceID"] });
        return test.identifiers[0].UUID;
    }

    public async enableNotifications(userUid: string, token: string): Promise<boolean> {
        const user = new UserModel();
        user.AlertsEnabled = true;
        user.NotificationToken = token;

        try {
            await this._dataSource.getRepository(UserModel).update(userUid, user);
            return true;
        }
        catch (e) {
            return false;
        }
    }

    public async disableNotifications(userUid: string): Promise<boolean> {
        const user = new UserModel();
        user.AlertsEnabled = false;

        try {
            await this._dataSource.getRepository(UserModel).update(userUid, user);
            return true;
        }
        catch (e) {
            return false;
        }
    }

    public async updateSettings(userUid: string, radius: number): Promise<boolean> {
        const user = new UserModel();
        user.Radius = radius;

        try {
            await this._dataSource.getRepository(UserModel).update(userUid, user);
            return true;
        }
        catch (e) {
            return false;
        }
    }

    public async getUserInfo(userUid: string): Promise<UserInfoDto> {
        const userDB = await this._dataSource.getRepository(UserModel).findOneOrFail({
            where: {
                UUID: userUid
            },
            select: {
                AlertsEnabled: true,
                Radius: true
            }
        });

        return {
            radius: userDB.Radius,
            alertsEnabled: userDB.AlertsEnabled
        }
    }
}