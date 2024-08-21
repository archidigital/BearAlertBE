import { Between, DataSource, FindOperator } from "typeorm";
import { BearDto, CreateBearDto } from "../business/DTO/bear/bear.dto";
import { DatabaseModule } from "../database/database.module";
import { BearModel } from "../database/models/bear/bear.model";
import { Inject, Service } from "typedi";
import { RestResponseDto } from "../business/DTO/rest-response.dto";
import { BearVoteModel } from "../database/models/bear/bear-votes.model";
import dayjs from "dayjs";
import { IS3StorageProvider } from "../providers/s3storage.provider";


export interface IBearService {
    findAll(body: { selectedFilter: string }): Promise<BearDto[]>;
    create(userUid: string, newBear: CreateBearDto): Promise<BearDto>;
    thumbs(userUid: string, bearUid: string, direction: "up" | "down"): Promise<RestResponseDto>;
    storeImage(bearUid: string, filePath: string): Promise<boolean>;
    getImageUrl(bearUid: string): Promise<string | null>;
}

@Service()
export class BearService implements IBearService {
    private _dataSource: DataSource;

    constructor(@Inject("s3storageProvider") protected _s3storageProvider: IS3StorageProvider) {
        this._dataSource = DatabaseModule.dataSource;
    }

    private BetweenDates = (from: Date, to: Date): FindOperator<Date> =>
        Between(
            dayjs(from, "YYYY-MM-DD HH:MM:SS").toDate(),
            dayjs(to, "YYYY-MM-DD HH:MM:SS").toDate(),
        );


    public async create(userUid: string, newBear: CreateBearDto): Promise<BearDto> {
        const bear = new BearModel();
        bear.Description = newBear.description;
        bear.Lat = newBear.location.lat;
        bear.Lng = newBear.location.lng;
        bear.SpottedAt = new Date(newBear.dateTime);
        bear.CreatedByUUID = userUid;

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
            },
            addedBy: {
                name: "",
                reputation: ""
            },
            hasSource: newBear.hasSource
        }
    }



    public async findAll(body: { selectedFilter: string }): Promise<BearDto[]> {
        let from: Date = new Date();
        let to: Date = new Date();
        switch (body.selectedFilter) {
            case "Astazi": {
                // TODO: test with start of day bears
                from = dayjs(new Date()).startOf("day").toDate();
                to = dayjs(new Date()).endOf("day").toDate();
            } break;
            case "Ultima saptamana": {
                from = dayjs(new Date()).subtract(7, "days").startOf("day").toDate();
                to = dayjs(new Date()).endOf("day").toDate();
            } break;
            case "Ultimele 2 saptamani": {
                from = dayjs(new Date()).subtract(14, "days").startOf("day").toDate();
                to = dayjs(new Date()).endOf("day").toDate();
            } break;
            case "Ultima luna": {
                from = dayjs(new Date()).subtract(1, "month").startOf("day").toDate();
                to = dayjs(new Date()).endOf("day").toDate();
            } break;
            case "Ultimele 3 luni": {
                from = dayjs(new Date()).subtract(3, "month").startOf("day").toDate();
                to = dayjs(new Date()).endOf("day").toDate();
            } break;
        }

        const bears = await this._dataSource.getRepository(BearModel).find({
            relations: {
                Votes: true
            },
            where: {
                SpottedAt: this.BetweenDates(from, to)
            }
        });

        return bears.map(m => ({
            spottedAt: m.SpottedAt.toJSON(),
            description: m.Description,
            location: {
                lat: m.Lat,
                lng: m.Lng
            },
            uid: m.UUID,
            votes: {
                up: m.Votes.filter(f => f.ThumbsUp === true).length,
                down: m.Votes.filter(f => f.ThumbsUp === false).length
            },
            addedBy: {
                name: "",
                reputation: ""
            },
            hasSource: m.ImageSource != null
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

    public async storeImage(bearUid: string, filePath: string): Promise<boolean> {
        try {
            await this._dataSource.getRepository(BearModel).update(bearUid, {
                ImageSource: filePath
            });
            return true;
        } catch (e) {
            return false;
        }
    }

    public async getImageUrl(bearUid: string): Promise<string | null> {
        const bearDB = await this._dataSource.getRepository(BearModel).findOneOrFail({
            where: {
                UUID: bearUid
            },
            select: {
                ImageSource: true
            }
        });

        if (bearDB.ImageSource != null) {
            const imageUrl = await this._s3storageProvider.getFileUrl(bearDB.ImageSource);
            return imageUrl;
        } else return null;
    }
}