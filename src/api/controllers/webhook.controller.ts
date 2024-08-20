import { Body, JsonController, Param, Post, Req, UseBefore } from "routing-controllers";
import { Service, Inject } from "typedi";
import { IDeviceLogsService } from "../../services/device-logs.service";
import { DeviceLogDto } from "../../business/DTO/logs/device-log.dto";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { Request } from "express";

@JsonController("/webhooks")
@UseBefore(AuthMiddleware)
@Service()
export class WebhookController {
    constructor(@Inject("deviceLogsService") protected _deviceLogService: IDeviceLogsService) { }

    @Post("/device-logs")
    public async deviceLog(@Body() log: DeviceLogDto, @Req() req: Request): Promise<RestResponseDto> {
        const received = await this._deviceLogService.receiveLog(req.userUid, log)
        return { success: received }
    }
}