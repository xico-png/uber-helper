import { Module } from '@nestjs/common';
import { SingleRunService } from './single_run.service';
import { SingleRunController } from './single_run.controller';

@Module({
  controllers: [SingleRunController],
  providers: [SingleRunService],
})
export class SingleRunModule {}
