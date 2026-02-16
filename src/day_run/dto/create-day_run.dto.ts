import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator"
import { FixedRun } from "src/fixed_run/entities/fixed_run.entity"
import { SingleRun } from "src/single_run/entities/single_run.entity"
import { OneToMany } from "typeorm";

export class CreateDayRunDto {
    @ApiProperty({ example: '2024-06-01' })
    day: string;

    @ApiProperty({ type: () => [FixedRun] })
    @OneToMany(() => FixedRun, fixed => fixed.dayRun, {
        cascade: true,
    })
    fixedRuns: FixedRun[];

    @ApiProperty({ type: () => [SingleRun] })
    @OneToMany(() => SingleRun, single => single.dayRun, {
        cascade: true,
    })
    singleRuns: SingleRun[];
    
    @ApiProperty({ example: 100 })
    @IsNumber()
    km_traveled: number

    @ApiProperty({ example: 50 })
    @IsNumber()
    fuel_cost: number

    @ApiProperty({ example: 200 })
    @IsNumber()
    invoicing: number

    @ApiProperty({ example: 150 })
    @IsNumber()
    estimated_profit: number

    @ApiProperty({ example: 75 })
    @IsNumber()
    estimated_maintenance_cost: number
}
