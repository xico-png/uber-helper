import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FixedRunService } from './fixed_run.service';
import { CreateFixedRunDto } from './dto/create-fixed_run.dto';
import { UpdateFixedRunDto } from './dto/update-fixed_run.dto';

@Controller('fixed-run')
export class FixedRunController {
  constructor(private readonly fixedRunService: FixedRunService) {}

  @Post()
  create(@Body() createFixedRunDto: CreateFixedRunDto) {
    return this.fixedRunService.create(createFixedRunDto);
  }

  @Get()
  findAll() {
    return this.fixedRunService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fixedRunService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFixedRunDto: UpdateFixedRunDto) {
    return this.fixedRunService.update(+id, updateFixedRunDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fixedRunService.remove(+id);
  }
}
