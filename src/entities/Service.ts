import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";
import type {IService} from "../models/service.model";

@Entity()
export class Service implements IService {
    @PrimaryGeneratedColumn() id: number;
    @Column() title: string;
    @Column() icon: string;
    @Column() description: string;
    @Column("text", { array: true }) details: string[];
    @Column("int", { array: true }) available: number[];
    @Column() order: number;
}
