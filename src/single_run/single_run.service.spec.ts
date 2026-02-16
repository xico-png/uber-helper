import { Test, TestingModule } from '@nestjs/testing';
import { SingleRunService } from './single_run.service';

describe('SingleRunService', () => {
  let service: SingleRunService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SingleRunService],
    }).compile();

    service = module.get<SingleRunService>(SingleRunService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
