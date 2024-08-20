import { Body, Get, JsonController, Param, Post, UseBefore } from "routing-controllers";
import { ExternalAuthMiddleware } from "../middlewares/external-auth.middleware";
import { Inject, Service } from "typedi";
import { UserInfo, UserInfoDto, UserSettingsDto } from "../../business/DTO/user/user.dto";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";
import { IUserService } from "../../services/user.service";


@JsonController("/auth")
@UseBefore(ExternalAuthMiddleware)
@Service()
export class AuthController {
    constructor(@Inject("userService") protected _userService: IUserService) { }

    @Post()
    public async authenticateUser(@Body() userInfo: UserInfo): Promise<RestResponseDto<{ authToken: string }>> {
        const authToken = await this._userService.authenticateUser(userInfo);
        return {
            success: true,
            response: { authToken: authToken }
        }
    }
}
