
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { AlertsGateway } from '../../gateways/alerts.gateway';
import { UsersController } from './users.controller';
import { User } from './user.entity';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [TypeOrmModule.forFeature([User]), forwardRef(() => NotificationsModule)],
  providers: [UsersService, AlertsGateway],
  controllers: [UsersController],
  exports: [UsersService],
})
export class UsersModule {}
