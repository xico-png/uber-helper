import { Injectable } from '@nestjs/common';
import { CreateSingleRunDto } from './dto/create-single_run.dto';
import { UpdateSingleRunDto } from './dto/update-single_run.dto';

@Injectable()
export class SingleRunService {
  create(createSingleRunDto: CreateSingleRunDto) {
    return 'This action adds a new singleRun';
  }

  findAll() {
    return `This action returns all singleRun`;
  }

  findOne(id: number) {
    return `This action returns a #${id} singleRun`;
  }

  update(id: number, updateSingleRunDto: UpdateSingleRunDto) {
    return `This action updates a #${id} singleRun`;
  }

  remove(id: number) {
    return `This action removes a #${id} singleRun`;
  }
}
