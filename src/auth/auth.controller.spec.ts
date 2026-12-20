import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AuthService } from './auth.service.js';

describe('AuthController', () => {
  let controller: AuthController;
  let mockService:{
    login:ReturnType<typeof vi.fn>;
    logout:ReturnType<typeof vi.fn>;
    refresh:ReturnType<typeof vi.fn>
  }
  beforeEach(async () => {
    mockService = {
      login: vi.fn(),
      refresh: vi.fn(),
      logout: vi.fn()
    };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers:[
        {provide:AuthService,
          useValue:mockService
        }
      ]
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', async() => {
    await controller.login('sunny@gmail.com','12345')
    expect(mockService.login).toHaveBeenCalledWith(
  'sunny@gmail.com',
  '12345'
);
  });
});
