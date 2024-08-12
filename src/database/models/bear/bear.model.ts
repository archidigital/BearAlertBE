import { Column, CreateDateColumn, Entity } from "typeorm";
import { BaseModel } from "../base/base.model";
import { ColumnNumericTransformer } from "../helper";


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
}