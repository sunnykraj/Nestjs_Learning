import { Test, TestingModule } from '@nestjs/testing';
import { MockOauthController } from './mock-oauth.controller.js';

describe('MockOauthController', () => {
  let controller: MockOauthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MockOauthController],
    }).compile();

    controller = module.get<MockOauthController>(MockOauthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
