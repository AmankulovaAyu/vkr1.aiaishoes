export class OrderCreateDTO {
  address!: string;
  phoneNumber!: string;
  items!: OrderItemDTO[];
}

export class OrderItemDTO {
  productId!: string;
  quantity!: number;
}