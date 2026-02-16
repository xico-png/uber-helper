import { Injectable } from '@nestjs/common';
import { CreateDayRunDto } from './dto/create-day_run.dto';
import { UpdateDayRunDto } from './dto/update-day_run.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DayRun } from './entities/day_run.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DayRunService {

  constructor(
    @InjectRepository(DayRun)
    private readonly repo: Repository<DayRun>
  ) {}

  create(createDayRunDto: CreateDayRunDto) {
    const dayRun = this.repo.create(createDayRunDto);
    return this.repo.save(dayRun);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  update(id: number, updateDayRunDto: UpdateDayRunDto) {
    return this.repo.update(id, updateDayRunDto);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
