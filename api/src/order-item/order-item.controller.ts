import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';

import { OrderItemService } from './order-item.service.js';
import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';

@Controller('order-items')
export class OrderItemController {
  constructor(private readonly service: OrderItemService) {}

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

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateOrderItemDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrderItemDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}