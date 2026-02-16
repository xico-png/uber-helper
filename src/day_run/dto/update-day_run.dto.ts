import { PartialType } from '@nestjs/swagger';
import { CreateDayRunDto } from './create-day_run.dto';

export class UpdateDayRunDto extends PartialType(CreateDayRunDto) {}
