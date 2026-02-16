import { DayRun } from "src/day_run/entities/day_run.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
export class SingleRun {
    @PrimaryGeneratedColumn()
    id: number;
    @Column("float")
    km: number;

    @Column("float")
    fuel_travel: number;

    @Column("float")
    invoicing: number;

    @Column("float")
    price_suggested: number;

    @Column("float")
    fuel_cost: number;

    @Column("float")
    km_per_liter: number;

    @ManyToOne(() => DayRun, dayRun => dayRun.singleRuns)
    dayRun: DayRun;
}
