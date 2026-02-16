import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DayRunService } from './day_run.service';
import { CreateDayRunDto } from './dto/create-day_run.dto';
import { UpdateDayRunDto } from './dto/update-day_run.dto';

@Controller('day-run')
export class DayRunController {
  constructor(private readonly dayRunService: DayRunService) {}

  @Post()
  create(@Body() createDayRunDto: CreateDayRunDto) {
    return this.dayRunService.create(createDayRunDto);
  }

  @Get()
  findAll() {
    return this.dayRunService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dayRunService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDayRunDto: UpdateDayRunDto) {
    return this.dayRunService.update(+id, updateDayRunDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dayRunService.remove(+id);
  }
}
