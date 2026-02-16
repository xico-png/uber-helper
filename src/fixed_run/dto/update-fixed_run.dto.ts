import { PartialType } from '@nestjs/swagger';
import { CreateFixedRunDto } from './create-fixed_run.dto';

export class UpdateFixedRunDto extends PartialType(CreateFixedRunDto) {}
