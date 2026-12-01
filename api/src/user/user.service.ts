import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { SupabaseService } from '../database/supabase.service.js';

@Injectable()
export class UserService {
  constructor(private readonly supabase: SupabaseService){}

  async create(dto: CreateUserDto) {
    const { data, error } = await this.supabase
    .getClient()
    .from('user')
    .insert(dto)
    .select()
    .single();

    if (error) throw new Error(error.message);

    return data;
  }

  async findAll() {
    const { data, error } = await this.supabase
    .getClient()
    .from('user')
    .select('*');

    if(error) throw new Error(error.message);

    return data;
  }

  async findOne(id: number) {
    const { data, error } = await this.supabase
    .getClient()
    .from('user')
    .select('*')
    .eq('id', id)
    .single();

    if(error || !data){
      throw new NotFoundException('User not found');
    }

    return data;
  }

  async update(id: number, dto: UpdateUserDto) {
    const { data, error } = await this.supabase.
    getClient()
    .from('user')
    .update(dto)
    .eq('id', id)
    .select()
    .single();

    if (error || !data) {
      throw new NotFoundException('User not found');
    }

    return data;
  }

  async remove(id: number) {
    const { data, error } = await this.supabase
    .getClient()
    .from('user')
    .delete()
    .eq('id', id)
    .select()
    .maybeSingle()

    if(error) throw new Error(error.message);

    if(!data){
      throw new NotFoundException('User not found');
    }

    return { message: 'User deleted successfully'}
  }
}
