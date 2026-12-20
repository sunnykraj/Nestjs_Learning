console.log("JWT_SECRET loaded:", !!process.env.JWT_SECRET);
import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt.auth.guard.js';
import { ConfigModule,ConfigService } from '@nestjs/config';
import { PasswordService } from './password.service.js';

@Module({
 imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService,JwtAuthGuard,PasswordService],
  exports:[JwtAuthGuard,JwtModule]
})
export class AuthModule {}
