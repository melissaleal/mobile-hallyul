import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';

import { SupabaseService } from '../database/supabase.service.js';
import { CreateParticipationDto } from './dto/create-participation.dto.js';
import { UpdateParticipationDto } from './dto/update-participation.dto.js';

@Injectable()
export class ParticipationService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase
      .getClient()
      .from('Participation')
      .select('*');

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async findByGroupOrder(groupOrderId: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('Participation')
      .select('*')
      .eq('groupOrderId', groupOrderId);

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async findOne(id: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('Participation')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Participação não encontrada');

    return data;
  }

  async create(dto: CreateParticipationDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from('Participation')
      .insert(dto)
      .select()
      .single();

    if (error) throw new InternalServerErrorException(error.message);

    return data;
  }

  async update(id: number, dto: UpdateParticipationDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from('Participation')
      .update(dto)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Participação não encontrada');

    return data;
  }

  async remove(id: number) {
    const { data, error } = await this.supabase
      .getClient()
      .from('Participation')
      .delete()
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) throw new InternalServerErrorException(error.message);
    if (!data) throw new NotFoundException('Participação não encontrada');

    return { message: 'Participação removida com sucesso' };
  }
}