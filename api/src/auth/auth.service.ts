import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { SupabaseService } from '../database/supabase.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly supabase: SupabaseService,
    private readonly jwt: JwtService,
  ){}

  private get db(){
    return this.supabase.getClient();
  }

  async register(dto: RegisterDto) {
    const passwordHash = await bcrypt.hash(dto.password, 12);

    const { data, error } = await this.db
      .from('User')
      .insert({
        name: dto.name,
        username: dto.username,
        email: dto.email,
        passwordHash,
        cpf: dto.cpf,
        birthDate: dto.birthDate,
      })
      .select('id')
      .single();

    if (error) {
      if (error.code === '23505') {
    throw new ConflictException(
      this.duplicateMessage(error.message),
    );
  }

  throw new InternalServerErrorException(
    error.message,
  );
}

    return this.buildSession(data.id);
  }

  async login(dto: LoginDto) {
    const { data: user, error } = await this.db
      .from('User')
      .select('id, passwordHash')
      .eq('email', dto.email)
      .maybeSingle();

    if (error) throw new InternalServerErrorException();

    const valid =
      !!user?.passwordHash &&
      (await bcrypt.compare(dto.password, user.passwordHash));
    if (!user || !valid) {
      throw new UnauthorizedException('E-mail ou senha inválidos');
    }

    return this.buildSession(user.id);
  }

  async me(userId: number) {
    const { data, error } = await this.db
      .from('User')
      .select('id, name, username, email')
      .eq('id', userId)
      .maybeSingle();

    if (error) throw new InternalServerErrorException();
    if (!data) throw new UnauthorizedException();

    return data;
  }

  private async buildSession(userId: number) {
    const access_token = await this.jwt.signAsync({ sub: String(userId) });
    return { access_token };
  }

  private duplicateMessage(message: string) {
    if (message.includes('User_email_key')) return 'E-mail já cadastrado';
    if (message.includes('User_username_key')) return 'Nome de usuário já em uso';
    if (message.includes('User_cpf_key')) return 'CPF já cadastrado';
    return 'Dados já cadastrados';
  }
}