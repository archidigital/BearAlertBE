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
    @Max(10000, { message: "Raza maxima este de 10000 metrii (10 km)" })
    radius: number;
}