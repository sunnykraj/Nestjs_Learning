import { Test, TestingModule } from '@nestjs/testing';
import { DomoService } from './domo.service.js';

describe('DomoService', () => {
  let service: DomoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DomoService],
    }).compile();

    service = module.get<DomoService>(DomoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
