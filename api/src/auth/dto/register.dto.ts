import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsISO8601,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  Validate,
} from 'class-validator';
import { IsCpfConstraint } from './cpf.validator.js';

const toLower = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

const onlyDigits = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.replace(/\D/g, '') : value;

export class RegisterDto {
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  name!: string;

  @Transform(toLower)
  @Matches(/^[a-z0-9_.]{3,30}$/, {
    message: 'username deve ter de 3 a 30 caracteres: letras, números, _ ou .',
  })
  username!: string;

  @Transform(toLower)
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password!: string;

  @Transform(onlyDigits)
  @Validate(IsCpfConstraint)
  cpf!: string;

  @IsISO8601({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'birthDate deve estar no formato AAAA-MM-DD',
  })
  birthDate!: string;
}