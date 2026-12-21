import { Test, TestingModule } from '@nestjs/testing';
import { DomoController } from './domo.controller.js';

describe('DomoController', () => {
  let controller: DomoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DomoController],
    }).compile();

    controller = module.get<DomoController>(DomoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
