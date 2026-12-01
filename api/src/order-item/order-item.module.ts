import { Module } from '@nestjs/common';
import { OrderItemController } from './order-item.controller.js';
import { OrderItemService } from './order-item.service.js';

@Module({
  controllers: [OrderItemController],
  providers: [OrderItemService],
  exports: [OrderItemService],
})
export class OrderItemModule {}