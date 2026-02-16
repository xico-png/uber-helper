import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SingleRunService } from './single_run.service';
import { CreateSingleRunDto } from './dto/create-single_run.dto';
import { UpdateSingleRunDto } from './dto/update-single_run.dto';

@Controller('single-run')
export class SingleRunController {
  constructor(private readonly singleRunService: SingleRunService) {}

  @Post()
  create(@Body() createSingleRunDto: CreateSingleRunDto) {
    return this.singleRunService.create(createSingleRunDto);
  }

  @Get()
  findAll() {
    return this.singleRunService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.singleRunService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSingleRunDto: UpdateSingleRunDto) {
    return this.singleRunService.update(+id, updateSingleRunDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.singleRunService.remove(+id);
  }
}
