import { Module } from '@nestjs/common';
import { DomoController } from './domo.controller.js';
import { DomoService } from './domo.service.js';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports:[HttpModule],
  controllers: [DomoController],
  providers: [DomoService]
})
export class DomoModule {}
