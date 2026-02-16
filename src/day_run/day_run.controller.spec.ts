import { Test, TestingModule } from '@nestjs/testing';
import { DayRunController } from './day_run.controller';
import { DayRunService } from './day_run.service';

describe('DayRunController', () => {
  let controller: DayRunController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DayRunController],
      providers: [DayRunService],
    }).compile();

    controller = module.get<DayRunController>(DayRunController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
