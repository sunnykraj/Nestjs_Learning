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
import { ExternalApiModule } from './external-api/external-api.module.js';
import { DomoModule } from './domo/domo.module.js';
import { MockOauthModule } from './mock-oauth/mock-oauth.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule, AuthModule,
     ThrottlerModule.forRoot([
     {ttl:6000,limit:10}
     ]),
     ExternalApiModule,
     DomoModule,
     MockOauthModule
  ],
  controllers: [AppController],
  providers: [AppService,
    {provide:APP_GUARD,useClass:ThrottlerGuard}
  ],
})
export class AppModule {}