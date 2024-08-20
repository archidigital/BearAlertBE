import { Column, CreateDateColumn, Entity } from "typeorm";
import { BaseModel } from "../base/base.model";

@Entity({ name: "Users" })
export class UserModel extends BaseModel {
    @CreateDateColumn()
    CreatedAt: Date;

    @Column({ unique: true })
    DeviceID: string;

    @Column({ type: "character varying", nullable: true })
    NotificationToken: string | null;

    @Column({ default: 1000 })
    Radius: number; // Meters

    @Column({ default: false })
    AlertsEnabled: boolean;

    @Column({ default: "ios" })
    OS: string;
}