import { IsInt, IsNotEmpty } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"
import { DayRun } from "src/day_run/entities/day_run.entity"


export class CreateFixedRunDto {

    @ApiProperty({ 
        description: 'Distance in kilometers',
        example: 150.5 
    })
    @IsNotEmpty()
    km: number

    @ApiProperty({ 
        description: 'Fuel consumption per travel',
        example: 25.75 
    })
    @IsNotEmpty()
    fuel_per_travel: number

    @ApiProperty({ 
        description: 'Invoicing amount',
        example: 500.00 
    })
    @IsNotEmpty()
    invoicing: number

    @ApiProperty({ 
        description: 'Number of passengers',
        example: 4 
    })
    @IsInt()
    passengers: number

    @ApiProperty({ 
        description: 'Associated day run',
        type: () => DayRun 
    })
    dayRun: DayRun;
}
