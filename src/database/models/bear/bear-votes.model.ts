import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne } from "typeorm";
import { BaseModel } from "../base/base.model";
import { BearModel } from "./bear.model";
import { UserModel } from "../user/user.model";

@Entity({ name: "BearVotes" })
@Index(["UserUUID", "BearUUID"], { unique: true })
export class BearVoteModel extends BaseModel {
    @Column({ type: "uuid" })
    BearUUID: string;
    @ManyToOne(() => BearModel, (bear) => bear.Votes)
    @JoinColumn({ name: "BearUUID" })
    Bear: BearModel;

    @Column({ type: "uuid" })
    UserUUID: string;
    @ManyToOne(() => UserModel)
    @JoinColumn({ name: "UserUUID" })
    User: UserModel;

    @Column()
    ThumbsUp: boolean;

    @CreateDateColumn()
    CreatedAt: Date;
}