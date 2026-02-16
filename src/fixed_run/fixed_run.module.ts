import { Module } from '@nestjs/common';
import { FixedRunService } from './fixed_run.service';
import { FixedRunController } from './fixed_run.controller';
import { FixedRun } from './entities/fixed_run.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([FixedRun])],
  controllers: [FixedRunController],
  providers: [FixedRunService],
})
export class FixedRunModule {}
