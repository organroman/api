import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class OrderApiResponseDto<T> {
  @ApiProperty({
    example: true,
    description: 'Indicates if the order was created successfully',
  })
  success: boolean;

  @ApiProperty({
    description: 'The data of the created order',
    type: Object,
  })
  data: T;

  @ApiPropertyOptional({
    description: 'Optional message',
    nullable: true,
    required: false,
  })
  message: string;
}

export class OrderItemsResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  productId: string;

  @ApiProperty()
  productName: string;

  @ApiProperty()
  quantity: number;

  @ApiProperty()
  price: number;

  @ApiProperty()
  subtotal: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
export class OrderResponseDto {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'Unique identifier for the order',
  })
  id: string;

  @ApiProperty()
  userId: string;

  @ApiProperty()
  status: string;

  @ApiProperty()
  total: number;

  @ApiProperty()
  shippingAddress: string;

  @ApiProperty({ type: [OrderItemsResponseDto] })
  items: OrderItemsResponseDto[];

  @ApiProperty()
  createdAt: Date;

  updatedAt: Date;
}

export class PaginatedOrdersResponseDto {
  @ApiProperty({
    type: [OrderResponseDto],
  })
  data: OrderResponseDto[];

  @ApiProperty()
  total: number;

  @ApiProperty()
  page: number;

  @ApiProperty()
  limit: number;
}
