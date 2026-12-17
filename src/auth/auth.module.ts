import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt.auth.guard.js';

@Module({
  imports:[JwtModule.register({
    secret:process.env.JWT_SECRET,
    signOptions:{expiresIn:"1h"}
  })],
  controllers: [AuthController],
  providers: [AuthService,JwtAuthGuard],
  exports:[JwtAuthGuard,JwtModule]
})
export class AuthModule {}
