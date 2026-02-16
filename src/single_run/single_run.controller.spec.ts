import { Test, TestingModule } from '@nestjs/testing';
import { SingleRunController } from './single_run.controller';
import { SingleRunService } from './single_run.service';

describe('SingleRunController', () => {
  let controller: SingleRunController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SingleRunController],
      providers: [SingleRunService],
    }).compile();

    controller = module.get<SingleRunController>(SingleRunController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
