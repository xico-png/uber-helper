import { PartialType } from '@nestjs/swagger';
import { CreateSingleRunDto } from './create-single_run.dto';

export class UpdateSingleRunDto extends PartialType(CreateSingleRunDto) {}
