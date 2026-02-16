import { ApiProperty } from "@nestjs/swagger/dist/decorators/api-property.decorator"
import { IsNotEmpty, IsNumber, IsPositive } from "class-validator"
import { DayRun } from "src/day_run/entities/day_run.entity"

export class CreateSingleRunDto {
    @ApiProperty({ 
        description: 'Distance in kilometers',
        example: 85.3 
    })
    @IsNotEmpty()
    @IsNumber()
    km: number

    @ApiProperty({ 
        description: 'Fuel consumption for the travel',
        example: 12.5 
    })
    @IsNotEmpty()
    @IsNumber()
    fuel_travel: number

    @ApiProperty({ 
        description: 'Invoicing amount',
        example: 350.00 
    })
    @IsNotEmpty()
    @IsNumber()
    invoicing: number

    @ApiProperty({ 
        description: 'Suggested price for the run',
        example: 400.00 
    })
    @IsNotEmpty()
    @IsNumber()
    price_suggested: number

    @ApiProperty({ 
        description: 'Cost of fuel for the run',
        example: 75.00 
    })
    @IsNotEmpty()
    @IsNumber()
    fuel_cost: number

    @ApiProperty({ 
        description: 'Kilometers per liter efficiency',
        example: 8.5 
    })
    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    km_per_liter: number

    @ApiProperty({ 
        description: 'Associated day run',
        type: () => DayRun 
    })
    dayRun: DayRun;
}
