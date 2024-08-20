import { Body, JsonController, Param, Post, Req, UseBefore } from "routing-controllers";
import { Service, Inject } from "typedi";
import { BearDto, CreateBearDto } from "../../business/DTO/bear/bear.dto";
import { IBearService } from "../../services/bear.service";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { Request } from "express";


@JsonController("/bears")
@UseBefore(AuthMiddleware)
@Service()
export class BearController {
    constructor(@Inject("bearService") protected _bearService: IBearService) { }

    @Post("/list")
    public async listAllBears(@Body() body: { selectedFilter: string }): Promise<BearDto[]> {
        return this._bearService.findAll(body);
    }

    @Post()
    public async createBear(@Body({ validate: true }) newBear: CreateBearDto, @Req() req: Request): Promise<BearDto> {
        return await this._bearService.create(req.userUid, newBear);
    }

    @Post("/:bearUid/thumbs/:dir")
    public async thumbs(@Param("bearUid") bearUid: string, @Param("dir") direction: "up" | "down", @Req() req: Request): Promise<RestResponseDto> {
        return await this._bearService.thumbs(req.userUid, bearUid, direction);
    }
}
