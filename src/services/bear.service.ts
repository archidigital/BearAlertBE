import { DataSource } from "typeorm";
import { BearDto, CreateBearDto } from "../business/DTO/bear/bear.dto";
import { DatabaseModule } from "../database/database.module";
import { BearModel } from "../database/models/bear/bear.model";
import { Service } from "typedi";


export interface IBearService {
    findAll(): Promise<BearDto[]>;
    create(newBear: CreateBearDto): Promise<BearDto>;
}

@Service()
export class BearService implements IBearService {
    private _dataSource: DataSource;

    constructor() {
        this._dataSource = DatabaseModule.dataSource;
    }

    public async create(newBear: CreateBearDto): Promise<BearDto> {
        const bear = new BearModel();
        bear.Description = newBear.description;
        bear.Lat = newBear.location.lat;
        bear.Lng = newBear.location.lng;
        bear.SpottedAt = new Date(newBear.dateTime);

        const bearDB = await this._dataSource.getRepository(BearModel).save(bear);
        return {
            spottedAt: bearDB.SpottedAt.toJSON(),
            description: bearDB.Description,
            location: {
                lat: bearDB.Lat,
                lng: bearDB.Lng,
            },
            uid: bearDB.UUID,
            votes: {
                up: 0,
                down: 0
            }
        }
    }

    public async findAll(): Promise<BearDto[]> {
        const bears = await this._dataSource.getRepository(BearModel).find();
        return bears.map(m => ({
            spottedAt: m.CreatedAt.toJSON(),
            description: m.Description,
            location: {
                lat: m.Lat,
                lng: m.Lng
            },
            uid: m.UUID,
            votes: {
                up: 0,
                down: 0
            }
        }))
    }

}