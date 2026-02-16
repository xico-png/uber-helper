import { Test, TestingModule } from '@nestjs/testing';
import { DayRunService } from './day_run.service';

describe('DayRunService', () => {
  let service: DayRunService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DayRunService],
    }).compile();

    service = module.get<DayRunService>(DayRunService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
