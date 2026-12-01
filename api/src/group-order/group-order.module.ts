import { Module } from '@nestjs/common';
import { GroupOrderController } from './group-order.controller.js';
import { GroupOrderService } from './group-order.service.js';

@Module({
  controllers: [GroupOrderController],
  providers: [GroupOrderService],
  exports: [GroupOrderService],
})
export class GroupOrderModule {}