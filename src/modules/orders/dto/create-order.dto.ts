import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class OrderItemDto {
  @ApiProperty({ example: 2, description: 'Quantity of the product' })
  @IsNotEmpty()
  @IsString()
  productId: string;

  @ApiProperty({ example: 3, description: 'Quantity of the product' })
  @IsNotEmpty()
  @IsNumber()
  quantity: number;

  @ApiProperty({ example: 29.99, description: 'Price of the product' })
  @IsNotEmpty()
  @IsNumber({
    maxDecimalPlaces: 2,
  })
  @Type(() => Number)
  price: number;
}

export class CreateOrderDto {
  @ApiProperty({
    type: [OrderItemDto],
    description: 'List of items in the order',
  })
  @IsArray()
  @Type(() => OrderItemDto)
  @ValidateNested({ each: true })
  items: OrderItemDto[];

  @ApiPropertyOptional({
    example: '123 Main St, City, Country',
    description: 'Shipping address for the order',
  })
  @IsOptional()
  @IsString()
  shippingAddress: string;
}
