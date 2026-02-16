import { IsNotEmpty, IsNumber } from "class-validator"
import { FixedRun } from "src/fixed_run/entities/fixed_run.entity"
import { SingleRun } from "src/single_run/entities/single_run.entity"
import { OneToMany } from "typeorm";

export class CreateDayRunDto {
    day: string
    @OneToMany(() => FixedRun, fixed => fixed.dayRun, {
        cascade: true,
    })
    fixedRuns: FixedRun[];
    @IsNotEmpty()
    run_single_ids: SingleRun[]
    @IsNumber()
    km_traveled: number
    @IsNumber()
    fuel_cost: number
    @IsNumber()
    invoicing: number
    @IsNumber()
    estimated_profit: number
    @IsNumber()
    estimated_maintenance_cost: number
}
