import { Injectable } from '@nestjs/common';
import { CreateFixedRunDto } from './dto/create-fixed_run.dto';
import { UpdateFixedRunDto } from './dto/update-fixed_run.dto';
import { FixedRun } from './entities/fixed_run.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class FixedRunService {
  constructor(
    @InjectRepository(FixedRun)
    private readonly repo: Repository<FixedRun>
  ) {}

  create(createFixedRunDto: CreateFixedRunDto) {
    const fixedRun = this.repo.create(createFixedRunDto);
    return this.repo.save(fixedRun);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOne({where: { id }});
  }

  update(id: number, updateFixedRunDto: UpdateFixedRunDto) {
    return this.repo.update(id, updateFixedRunDto);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
