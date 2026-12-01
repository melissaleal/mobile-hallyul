export class CreateOrderItemDto {
  groupOrderId!: number;
  name!: string;
  participationId?: number | null;
  price?: number | null;
  quantity?: number;
}