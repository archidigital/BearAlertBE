import { MaxLength } from "class-validator";

export type BearDto = {
    uid: string;
    description: string;
    votes: {
        up: number;
        down: number;
    }
    location: {
        lat: number;
        lng: number;
    },
    spottedAt: string; // JSON date
};

export class CreateBearDto {
    @MaxLength(5000)
    description: string;
    location: {
        lat: number;
        lng: number;
    };
    dateTime: number;
    userUid: string;
};