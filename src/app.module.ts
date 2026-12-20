import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
// import { UsersModule } from './users1/users1.module.js';
import { UsersModule } from './users1/users1.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule,ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule, AuthModule,
     ThrottlerModule.forRoot([
     {ttl:6000,limit:10}
     ])
  ],
  controllers: [AppController],
  providers: [AppService,
    {provide:APP_GUARD,useClass:ThrottlerGuard}
  ],
})
export class AppModule {}