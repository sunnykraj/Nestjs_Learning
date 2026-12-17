import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { User1Controller } from './users1.controller.js';
import { User1Sevices } from './user1.services.js';
import { LoggerMiddleware } from './logger.middleware.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports:[AuthModule],
  controllers: [UsersController,User1Controller],
  providers:[User1Sevices]

  

})
export class UsersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('user1')
  }
}
