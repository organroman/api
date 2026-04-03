import { ApiProperty } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({
    description: 'Unique identifier for the product',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;
  @ApiProperty({
    description: 'The name of the product',
    example: 'Sample Product',
  })
  name: string;
  @ApiProperty({
    description: 'A brief description of the product',
    example: 'This is a sample product description.',
    nullable: true,
  })
  description: string | null;

  @ApiProperty({
    description: 'The price of the product',
    example: 19.99,
  })
  price: number;

  @ApiProperty({
    description: 'The available stock of the product',
    example: 100,
  })
  stock: number;

  @ApiProperty({
    description: 'The SKU (Stock Keeping Unit) of the product',
    example: 'SKU12345',
  })
  sku: string;

  @ApiProperty({
    description: 'The URL of the product image',
    example: 'https://example.com/product-image.jpg',
    nullable: true,
  })
  imageUrl: string | null;

  @ApiProperty({
    description: 'The category of the product',
    example: 'Electronics',
    nullable: true,
  })
  category: string | null;

  @ApiProperty({
    description: 'Indicates whether the product is active',
    example: true,
  })
  isActive: boolean;

  @ApiProperty({
    description: 'The date and time when the product was created',
    example: '2023-01-01T00:00:00.000Z',
  })
  createdAt: Date;
  @ApiProperty({
    description: 'The date and time when the product was last updated',
    example: '2023-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}
