import { Module } from '@nestjs/common';
import { MockOauthController } from './mock-oauth.controller.js';

@Module({
  controllers: [MockOauthController]
})
export class MockOauthModule {}
