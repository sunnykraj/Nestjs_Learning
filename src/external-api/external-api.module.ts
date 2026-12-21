import { Module } from '@nestjs/common';
import { ExternalApiController } from './external-api.controller.js';
import { ExternalApiService } from './external-api.service.js';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports:[HttpModule],
  controllers: [ExternalApiController],
  providers: [ExternalApiService]
})
export class ExternalApiModule {}
