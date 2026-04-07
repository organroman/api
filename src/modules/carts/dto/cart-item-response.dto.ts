import { ApiProperty } from '@nestjs/swagger';
import { ProductResponseDto } from 'src/modules/products/dto/product-response.dto';

export class CartItemResponseDto {
  @ApiProperty({
    description: 'ID of the cart item',
    example: 'cart_item_12345',
  })
  id: string;
  @ApiProperty({
    description: 'ID of the cart this item belongs to',
    example: 'cart_12345',
  })
  cartId: string;
  @ApiProperty({
    description: 'ID of the product',
    example: 'product_12345',
  })
  productId: string;
  @ApiProperty({
    description: 'Quantity of the product in the cart',
    example: 2,
  })
  quantity: number;
  @ApiProperty({
    description: 'Product details',
    type: ProductResponseDto,
  })
  product: ProductResponseDto;
  @ApiProperty({
    description: 'Date when the cart item was created',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;
  @ApiProperty({
    description: 'Date when the cart item was last updated',
    example: '2023-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}
