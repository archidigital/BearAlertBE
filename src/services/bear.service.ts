import { DataSource } from "typeorm";
import { BearDto, CreateBearDto } from "../business/DTO/bear/bear.dto";
import { DatabaseModule } from "../database/database.module";
import { BearModel } from "../database/models/bear/bear.model";
import { Service } from "typedi";
import { RestResponseDto } from "../business/DTO/rest-response.dto";
import { BearVoteModel } from "../database/models/bear/bear-votes.model";


export interface IBearService {
    findAll(): Promise<BearDto[]>;
    create(newBear: CreateBearDto): Promise<BearDto>;
    thumbs(userUid: string, bearUid: string, direction: "up" | "down"): Promise<RestResponseDto>;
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
        bear.CreatedByUUID = newBear.userUid;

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
        const bears = await this._dataSource.getRepository(BearModel).find({
            relations: {
                Votes: true
            }
        });

        return bears.map(m => ({
            spottedAt: m.CreatedAt.toJSON(),
            description: m.Description,
            location: {
                lat: m.Lat,
                lng: m.Lng
            },
            uid: m.UUID,
            votes: {
                up: m.Votes.filter(f => f.ThumbsUp === true).length,
                down: m.Votes.filter(f => f.ThumbsUp === false).length
            }
        }))
    }

    public async thumbs(userUid: string, bearUid: string, direction: "up" | "down"): Promise<RestResponseDto> {
        const bearAddedBy = await this._dataSource.getRepository(BearModel).findOneOrFail({ where: { UUID: bearUid }, select: { CreatedByUUID: true } })

        if (bearAddedBy.CreatedByUUID === userUid) {
            return {
                success: false,
                message: "Ne pare rau dar nu iti poti vota singur evenimentul!"
            }
        }

        const bearVote = new BearVoteModel();
        bearVote.UserUUID = userUid;
        bearVote.BearUUID = bearUid;
        bearVote.ThumbsUp = direction === "up";

        await this._dataSource.getRepository(BearVoteModel).upsert(bearVote, {
            conflictPaths: ["UserUUID", "BearUUID"]
        });

        return { success: true }
    }
}