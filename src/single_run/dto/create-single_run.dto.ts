import { ApiProperty } from "@nestjs/swagger/dist/decorators/api-property.decorator"

export class CreateSingleRunDto {
    km: number
    fuel_travel: number
    invoicing: number
    price_suggested: number
    fuel_cost: number
    km_per_liter: number
}
