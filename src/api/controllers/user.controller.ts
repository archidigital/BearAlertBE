import { Body, JsonController, Post, UseBefore } from "routing-controllers";
import { ExternalAuthMiddleware } from "../middlewares/external-auth.middleware";
import { Inject, Service } from "typedi";
import { UserInfo } from "../../business/DTO/user/user.dto";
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
}
