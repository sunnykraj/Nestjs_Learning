import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { UnauthorizedException } from '@nestjs/common';
import { PasswordService } from './password.service.js';


describe('AuthService', () => {
  let service: AuthService;
let mockPasswordService: {
    hashPassword: ReturnType<typeof vi.fn>;
    verifyHash: ReturnType<typeof vi.fn>;
  };
  beforeEach(async () => {
     mockPasswordService = {
      hashPassword: vi.fn().mockResolvedValue('mock-hash'),
      verifyHash: vi.fn().mockResolvedValue(true),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService,
       {
          provide: JwtService,
          useValue: {
            signAsync: vi.fn().mockResolvedValue('mock-token'),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            getOrThrow: vi.fn().mockReturnValue('test-secret'),
          },
        },
         {
            provide: PasswordService,
            useValue: mockPasswordService,
          },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
     await service.initializeDemoUser();
  });
 it('should login with valid credentials', async () => {

    const result = await service.login(
      'sunny@gmail.com',
      '12345'
    );

    expect(result).toHaveProperty('access_Token');
    expect(result).toHaveProperty('refreshToken');

    expect(mockPasswordService.verifyHash)
      .toHaveBeenCalledWith('mock-hash', '12345');
  });
  it('should reject an incorrect password', async () => {

    mockPasswordService.verifyHash
      .mockResolvedValue(false);

    await expect(
      service.login('sunny@gmail.com', 'wrong123')
    ).rejects.toThrow(UnauthorizedException);

  });
   it('should reject an unknown email', async () => {

    await expect(
      service.login('unknown@gmail.com', '12345')
    ).rejects.toThrow(UnauthorizedException);

  });
});
