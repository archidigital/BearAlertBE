import { Body, JsonController, Param, Post, UseBefore } from "routing-controllers";
import { Service, Inject } from "typedi";
import { BearDto, CreateBearDto } from "../../business/DTO/bear/bear.dto";
import { IBearService } from "../../services/bear.service";
import { ExternalAuthMiddleware } from "../middlewares/external-auth.middleware";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";


@JsonController("/bears")
@UseBefore(ExternalAuthMiddleware)
@Service()
export class BearController {
    constructor(@Inject("bearService") protected _bearService: IBearService) { }

    @Post("/list")
    public async listAllBears(@Body() body: { selectedFilter: string }): Promise<BearDto[]> {
        return this._bearService.findAll(body);
    }

    @Post()
    public async createBear(@Body({ validate: true }) newBear: CreateBearDto): Promise<BearDto> {
        return await this._bearService.create(newBear);
    }

    @Post("/:bearUid/thumbs/:dir")
    public async thumbs(@Param("bearUid") bearUid: string, @Param("dir") direction: "up" | "down", @Body() body: { userUid: string }): Promise<RestResponseDto> {
        return await this._bearService.thumbs(body.userUid, bearUid, direction);
    }
}
