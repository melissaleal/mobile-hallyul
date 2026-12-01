export class UpdateOrderItemDto {
  groupOrderId?: number;
  name?: string;
  participationId?: number | null;
  price?: number | null;
  quantity?: number;
}