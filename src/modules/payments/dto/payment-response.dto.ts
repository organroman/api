import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentIntentResponse {
  @ApiProperty({
    description: 'The client secret for the payment intent',
    example:
      'pi_1J2Y3Z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0_secret_1A2B3C4D5E',
  })
  clientSecret: string;

  @ApiProperty({
    description: 'The unique identifier of the payment',
    example: 'pay_1J2Y3Z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0',
  })
  paymentId: string;
}

export class PaymentResponseDto {
  @ApiProperty({
    description: 'The unique identifier of the payment intent',
    example: 'pi_1J2Y3Z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0',
  })
  id: string;

  @ApiProperty({
    description:
      'The unique identifier of the order associated with the payment intent',
    example:
      'order_1J2Y3Z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0',
  })
  orderId: string;

  @ApiProperty({
    example: 99.87,
  })
  amount: number;

  @ApiProperty({
    example: 'user_1J2Y3Z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0',
  })
  userId: string;

  @ApiProperty({
    example: 'usd',
  })
  currency: string;

  @ApiProperty({
    example: 'COMPLETED',
    enum: ['PENDING', 'COMPLETED', 'FAILED', 'CANCELED'],
  })
  status: string;

  @ApiProperty({
    example: 'STRIPE',
    nullable: true,
  })
  paymentMethod: string | null;

  @ApiProperty({
    example: 'txn_1J2Y3Z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P0Q1R2S3T4U5V6W7X8Y9Z0',
    nullable: true,
  })
  transactionId: string | null;

  @ApiProperty({
    example: '2024-06-01T12:34:56Z',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2024-06-01T12:34:56Z',
  })
  updatedAt: Date;
}

export class PaymentApiResponseDto {
  @ApiProperty({
    description: 'Indicates whether the payment was successful',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'The payment details',
    type: PaymentResponseDto,
  })
  data: PaymentResponseDto;
  @ApiProperty({
    description:
      'An optional message providing additional information about the payment response',
    example: 'Payment intent created successfully',
    nullable: true,
  })
  message?: string;
}

export class CreatePaymentIntentApiResponseDto {
  @ApiProperty({
    description: 'Indicates whether the payment was successful',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'The payment details',
    type: CreatePaymentIntentResponse,
  })
  data: CreatePaymentIntentResponse;
  @ApiProperty({
    example: 'Payment intent created successfully',
    nullable: true,
  })
  message?: string;
}
