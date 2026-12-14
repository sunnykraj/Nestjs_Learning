import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { User1Controller } from './users1.controller.js';

@Module({
  controllers: [UsersController,User1Controller]
})
export class UsersModule {}
