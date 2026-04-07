import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsString } from 'class-validator';

export class CartItemDto {
  @ApiProperty({
    description: 'ID of the product to merge into the cart',
    example: 'prod_12345',
  })
  @IsString()
  productId: string;

  @ApiProperty({
    description: 'Quantity of the product to merge into the cart',
    example: 2,
    minimum: 1,
  })
  @IsNumber()
  quantity: number;
}
export class MergeCartDto {
  @ApiProperty({
    type: [CartItemDto],
    description: 'Items to merge into the cart',
  })
  @IsArray()
  items: CartItemDto[];
}
