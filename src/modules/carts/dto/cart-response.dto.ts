import { ApiProperty } from '@nestjs/swagger';
import { CartItemResponseDto } from './cart-item-response.dto';

export class CartResponseDto {
  @ApiProperty({
    description: 'ID of the cart',
    example: 'cart_12345',
  })
  id: string;
  @ApiProperty({
    description: 'ID of the user who owns the cart',
    example: 'user_12345',
  })
  userId: string;

  @ApiProperty({
    description: 'Items in the cart',
    type: [CartItemResponseDto],
  })
  cartItems: CartItemResponseDto[];

  @ApiProperty({
    description: 'Total price of the cart',
    example: 100.5,
  })
  totalPrice: number;

  @ApiProperty({
    description: 'Total number of items in the cart',
    example: 5,
  })
  totalItems: number;

  @ApiProperty({
    description: 'Date when the cart was created',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Date when the cart was last updated',
    example: '2023-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}
