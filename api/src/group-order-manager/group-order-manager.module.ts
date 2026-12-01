import { Module } from '@nestjs/common';
import { GroupOrderManagerController } from './group-order-manager.controller.js';
import { GroupOrderManagerService } from './group-order-manager.service.js';

@Module({
  controllers: [GroupOrderManagerController],
  providers: [GroupOrderManagerService],
  exports: [GroupOrderManagerService],
})
export class GroupOrderManagerModule {}