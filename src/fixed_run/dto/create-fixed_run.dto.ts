import { IsInt, IsNotEmpty } from "class-validator"


export class CreateFixedRunDto {
    @IsNotEmpty()
    km: number

    @IsNotEmpty()
    fuel_per_travel: number

    @IsNotEmpty()
    invoicing: number

    @IsInt()
    passengers: number
    
}
