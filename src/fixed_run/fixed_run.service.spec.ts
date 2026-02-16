import { Test, TestingModule } from '@nestjs/testing';
import { FixedRunService } from './fixed_run.service';

describe('FixedRunService', () => {
  let service: FixedRunService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FixedRunService],
    }).compile();

    service = module.get<FixedRunService>(FixedRunService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
