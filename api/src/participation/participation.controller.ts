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

import { ParticipationService } from './participation.service.js';
import { CreateParticipationDto } from './dto/create-participation.dto.js';
import { UpdateParticipationDto } from './dto/update-participation.dto.js';

@Controller('participations')
export class ParticipationController {
  constructor(private readonly service: ParticipationService) {}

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
  create(@Body() dto: CreateParticipationDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateParticipationDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}