import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';

import { GroupOrderManagerService } from './group-order-manager.service.js';
import { CreateGroupOrderManagerDto } from './dto/create-group-order-manager.dto.js';

@Controller('group-order-managers')
export class GroupOrderManagerController {
  constructor(private readonly service: GroupOrderManagerService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('group-order/:groupOrderId')
  findByGroupOrder(
    @Param('groupOrderId', ParseIntPipe) groupOrderId: number,
  ) {
    return this.service.findByGroupOrder(groupOrderId);
  }

  @Get(':groupOrderId/:userId')
  findOne(
    @Param('groupOrderId', ParseIntPipe) groupOrderId: number,
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.service.findOne(groupOrderId, userId);
  }

  @Post()
  create(@Body() dto: CreateGroupOrderManagerDto) {
    return this.service.create(dto);
  }

  @Delete(':groupOrderId/:userId')
  remove(
    @Param('groupOrderId', ParseIntPipe) groupOrderId: number,
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.service.remove(groupOrderId, userId);
  }
}