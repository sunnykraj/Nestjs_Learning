import { Module } from '@nestjs/common';
import { DomoController } from './domo.controller.js';
import { DomoService } from './domo.service.js';
import { HttpModule } from '@nestjs/axios';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports:[HttpModule,
    CacheModule.register({
      ttl:6000,max:100
    })
  ],
  controllers: [DomoController],
  providers: [DomoService]
})
export class DomoModule {}
