import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';

import { SupabaseService } from '../database/supabase.service.js';
import { CreateGroupOrderDto } from './dto/create-group-order.dto.js';
import { UpdateGroupOrderDto } from './dto/update-group-order.dto.js';

@Injectable()
export class GroupOrderService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrder')
      .select('*');

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async findOne(id: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrder')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('GroupOrder não encontrado');

    return data;
  }

  async create(dto: CreateGroupOrderDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrder')
      .insert(dto)
      .select()
      .single();

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async update(id: number, dto: UpdateGroupOrderDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrder')
      .update(dto)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('GroupOrder não encontrado');

    return data;
  }

  async remove(id: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrder')
      .delete()
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('GroupOrder não encontrado');

    return { message: 'GroupOrder removido com sucesso' };
  }
}