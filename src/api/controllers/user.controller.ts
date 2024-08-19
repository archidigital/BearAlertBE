import { Body, Get, JsonController, Param, Post, UseBefore } from "routing-controllers";
import { ExternalAuthMiddleware } from "../middlewares/external-auth.middleware";
import { Inject, Service } from "typedi";
import { UserInfo, UserInfoDto, UserSettingsDto } from "../../business/DTO/user/user.dto";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";
import { IUserService } from "../../services/user.service";


@JsonController("/users")
@UseBefore(ExternalAuthMiddleware)
@Service()
export class UserController {
    constructor(@Inject("userService") protected _userService: IUserService) { }

    @Post("/upsert")
    public async upsertUserInfo(@Body() newUser: UserInfo): Promise<RestResponseDto<string>> {
        const userUid = await this._userService.upsertUserInfo(newUser);
        return {
            success: true,
            response: userUid
        }
    }

    @Post("/:userUid/enable-notifications")
    public async enableNotifications(@Param("userUid") userUid: string, @Body() body: { token: string }): Promise<RestResponseDto<string>> {
        const success = await this._userService.enableNotifications(userUid, body.token);
        return {
            success: success,
        }
    }

    @Post("/:userUid/disable-notifications")
    public async disableNotifications(@Param("userUid") userUid: string): Promise<RestResponseDto<string>> {
        const success = await this._userService.disableNotifications(userUid);
        return {
            success: success,
        }
    }

    @Post("/:userUid/update-settings")
    public async updateSettings(@Param("userUid") userUid: string, @Body({ validate: true }) body: UserSettingsDto): Promise<RestResponseDto<string>> {
        const success = await this._userService.updateSettings(userUid, body.radius);
        return {
            success: success,
        }
    }

    @Get("/:userUid")
    public async getUserInfo(@Param("userUid") userUid: string): Promise<UserInfoDto> {
        return await this._userService.getUserInfo(userUid);
    }
}
