import { Body, JsonController, Param, Post, UseBefore } from "routing-controllers";
import { ExternalAuthMiddleware } from "../middlewares/external-auth.middleware";
import { Service, Inject } from "typedi";
import { IDeviceLogsService } from "../../services/device-logs.service";
import { DeviceLogDto } from "../../business/DTO/logs/device-log.dto";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";

@JsonController("/webhooks")
@UseBefore(ExternalAuthMiddleware)
@Service()
export class WebhookController {
    constructor(@Inject("deviceLogsService") protected _deviceLogService: IDeviceLogsService) { }

    @Post("/device-logs/:userUid")
    public async deviceLog(@Body() log: DeviceLogDto, @Param("userUid") userUid: string): Promise<RestResponseDto> {
        const received = await this._deviceLogService.receiveLog(userUid, log)
        return { success: received }
    }
}