import { Module } from '@nestjs/common';
import { DayRunService } from './day_run.service';
import { DayRunController } from './day_run.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DayRun } from './entities/day_run.entity';

@Module({
  controllers: [DayRunController],
  providers: [DayRunService],
  imports: [TypeOrmModule.forFeature([DayRun])]
})
export class DayRunModule {}
