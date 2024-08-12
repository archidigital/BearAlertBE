import { Body, JsonController, Post } from "routing-controllers";
import { Service, Inject } from "typedi";
import { BearDto, CreateBearDto } from "../../business/DTO/bear/bear.dto";
import { IBearService } from "../../services/bear.service";


@JsonController("/bears")
@Service()
export class BearController {
    constructor(@Inject("bearService") protected _bearService: IBearService) { }

    @Post("/list")
    public async listAllBears(): Promise<BearDto[]> {
        return this._bearService.findAll();
    }

    @Post()
    public async createBear(@Body() newBear: CreateBearDto): Promise<BearDto> {
        return await this._bearService.create(newBear);
    }
}
