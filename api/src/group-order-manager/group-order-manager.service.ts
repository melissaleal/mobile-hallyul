import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';

import { SupabaseService } from '../database/supabase.service.js';
import { CreateGroupOrderManagerDto } from './dto/create-group-order-manager.dto.js';

@Injectable()
export class GroupOrderManagerService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrderManager')
      .select('*');

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async findByGroupOrder(groupOrderId: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrderManager')
      .select('*')
      .eq('groupOrderId', groupOrderId);

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async findOne(groupOrderId: number, userId: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrderManager')
      .select('*')
      .eq('groupOrderId', groupOrderId)
      .eq('userId', userId)
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Gerenciador não encontrado');

    return data;
  }

  async create(dto: CreateGroupOrderManagerDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrderManager')
      .insert(dto)
      .select()
      .single();

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async remove(groupOrderId: number, userId: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('GroupOrderManager')
      .delete()
      .eq('groupOrderId', groupOrderId)
      .eq('userId', userId)
      .select()
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Gerenciador não encontrado');

    return { message: 'Gerenciador removido com sucesso' };
  }
}