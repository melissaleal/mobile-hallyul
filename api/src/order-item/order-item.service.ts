import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';

import { SupabaseService } from '../database/supabase.service.js';
import { CreateOrderItemDto } from './dto/create-order-item.dto.js';
import { UpdateOrderItemDto } from './dto/update-order-item.dto.js';

@Injectable()
export class OrderItemService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase
      .getClient()
      .from('OrderItem')
      .select('*');

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async findByGroupOrder(groupOrderId: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('OrderItem')
      .select('*')
      .eq('groupOrderId', groupOrderId);

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async findOne(id: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('OrderItem')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Item não encontrado');

    return data;
  }

  async create(dto: CreateOrderItemDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from('OrderItem')
      .insert(dto)
      .select()
      .single();

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async update(id: number, dto: UpdateOrderItemDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from('OrderItem')
      .update(dto)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Item não encontrado');

    return data;
  }

  async remove(id: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('OrderItem')
      .delete()
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Item não encontrado');

    return { message: 'Item removido com sucesso' };
  }
}