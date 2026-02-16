import { Test, TestingModule } from '@nestjs/testing';
import { FixedRunController } from './fixed_run.controller';
import { FixedRunService } from './fixed_run.service';

describe('FixedRunController', () => {
  let controller: FixedRunController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FixedRunController],
      providers: [FixedRunService],
    }).compile();

    controller = module.get<FixedRunController>(FixedRunController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
