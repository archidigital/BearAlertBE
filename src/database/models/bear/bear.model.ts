import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany } from "typeorm";
import { BaseModel } from "../base/base.model";
import { ColumnNumericTransformer } from "../helper";
import { BearVoteModel } from "./bear-votes.model";
import { UserModel } from "../user/user.model";


@Entity({ name: "Bears" })
export class BearModel extends BaseModel {
    @Column({ type: "text" })
    Description: string;

    @CreateDateColumn()
    CreatedAt: Date;

    @Column({ type: "timestamptz" })
    SpottedAt: Date;

    @Column({ type: "decimal", precision: 8, scale: 6, transformer: new ColumnNumericTransformer() })
    Lat: number;

    @Column({ type: "decimal", precision: 8, scale: 6, transformer: new ColumnNumericTransformer() })
    Lng: number;

    @Column({ type: "uuid" })
    CreatedByUUID: string;
    @ManyToOne(() => UserModel)
    @JoinColumn({ name: "CreatedByUUID" })
    CreatedBy: UserModel;

    @OneToMany(() => BearVoteModel, (vote) => vote.Bear)
    Votes: BearVoteModel[];

    @Column({ nullable: true, type: "character varying" })
    ImageSource: string | null;
}