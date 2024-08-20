import { Max, Min } from "class-validator";

export type UserInfo = {
    deviceId: string;
    os: string;
};

export type UserInfoDto = {
    radius: number;
    alertsEnabled: boolean;
};

export class UserSettingsDto {
    @Min(1, { message: "Raza minima este de 1 metru" })
    @Max(100000, { message: "Raza maxima este de 100 000 metrii (100 km)" })
    radius: number;
}