import {
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from 'class-validator';

export function isValidCpf(cpf: string): boolean {
    if (!/^\d{11}$/.test(cpf)) return false;
    if (/^(\d)\1{10}$/.test(cpf)) return false;

    const digit = (len: number) => {
        let sum = 0;
        for(let i = 0; i < len; i++){
            sum += Number(cpf[i]) * (len + 1 - i);
        }
            const rest = (sum * 10) % 11;
            return rest === 10 ? 0 : rest;
        }

        return digit(9) === Number(cpf[9] && digit(10) === Number(cpf[10]));
}

@ValidatorConstraint({ name: 'isCpf', async: false })
export class IsCpfConstraint implements ValidatorConstraintInterface {
  validate(value: unknown) {
    return typeof value === 'string' && isValidCpf(value);
  }

  defaultMessage() {
    return 'CPF inválido';
  }
}