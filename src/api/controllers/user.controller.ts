import { Body, Get, JsonController, Param, Post, Req, UseBefore } from "routing-controllers";
import { Inject, Service } from "typedi";
import { UserInfo, UserInfoDto, UserSettingsDto } from "../../business/DTO/user/user.dto";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";
import { IUserService } from "../../services/user.service";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { Request } from "express";


@JsonController("/users")
@UseBefore(AuthMiddleware)
@Service()
export class UserController {
    constructor(@Inject("userService") protected _userService: IUserService) { }

    @Post("/enable-notifications")
    public async enableNotifications(@Body() body: { token: string }, @Req() req: Request): Promise<RestResponseDto<string>> {
        const success = await this._userService.enableNotifications(req.userUid, body.token);
        return {
            success: success,
        }
    }

    @Post("/disable-notifications")
    public async disableNotifications(@Req() req: Request): Promise<RestResponseDto<string>> {
        const success = await this._userService.disableNotifications(req.userUid);
        return {
            success: success,
        }
    }

    @Post("/update-settings")
    public async updateSettings(@Req() req: Request, @Body({ validate: true }) body: UserSettingsDto): Promise<RestResponseDto<string>> {
        const success = await this._userService.updateSettings(req.userUid, body.radius);
        return {
            success: success,
        }
    }

    @Get("/me")
    public async getUserInfo(@Req() req: Request): Promise<UserInfoDto> {
        return await this._userService.getUserInfo(req.userUid);
    }
}
