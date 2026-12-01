import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { DatabaseModule } from './database/database.module.js';
import { AuthModule } from './auth/auth.module.js';
import { GroupOrderModule } from './group-order/group-order.module.js';
import { GroupOrderManagerModule } from './group-order-manager/group-order-manager.module.js';
import { OrderItemModule } from './order-item/order-item.module.js';
import { ParticipationModule } from './participation/participation.module.js';
import { UserModule } from './user/user.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    DatabaseModule,
    GroupOrderModule,
    GroupOrderManagerModule,
    OrderItemModule,
    ParticipationModule,
    UserModule,
    AuthModule
  ],
})
export class AppModule {}