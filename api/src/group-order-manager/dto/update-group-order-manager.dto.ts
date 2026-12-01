import { PartialType } from '@nestjs/mapped-types';
import { CreateGroupOrderManagerDto } from './create-group-order-manager.dto.js';

export class UpdateGroupOrderManagerDto extends PartialType(CreateGroupOrderManagerDto) {}
