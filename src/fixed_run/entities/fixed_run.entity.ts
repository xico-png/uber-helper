import { DayRun } from "src/day_run/entities/day_run.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
export class FixedRun {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("float")
    km: number

    @Column("float")
    fuel_per_travel: number;

    @Column("float")
    invoicing: number;

    @Column("int")
    passengers: number;

    @ManyToOne(() => DayRun, dayRun => dayRun.fixedRuns)
    dayRun: DayRun;
}
