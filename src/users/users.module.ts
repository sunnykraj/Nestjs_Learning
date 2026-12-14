import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { User1Controller } from './users1.controller.js';
import { User1Sevices } from './user1.services.js';

@Module({
  controllers: [UsersController,User1Controller],
  providers:[User1Sevices]
})
export class UsersModule {}
