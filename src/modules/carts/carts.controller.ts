import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CartsService } from './carts.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { CartResponseDto } from './dto/cart-response.dto';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { MergeCartDto } from './dto/merge-carts.dto';

@Controller('cart')
@UseGuards(JwtAuthGuard)
@ApiTags('cart')
@ApiBearerAuth('JWT-Auth')
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Post('items')
  @ApiOperation({ summary: 'Add item to cart' })
  @ApiBody({
    description: 'Cart data to create or update',
    type: AddToCartDto,
  })
  @ApiCreatedResponse({
    description: 'Cart created or updated successfully',
    type: CartResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Product not found' })
  @ApiBadRequestResponse({ description: 'Product unavailable or out of stock' })
  async addToCart(
    @Body() addToCartDto: AddToCartDto,
    @GetUser('id') userId: string,
  ): Promise<CartResponseDto> {
    return await this.cartsService.addToCart(addToCartDto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Get current user cart' })
  @ApiResponse({
    status: 200,
    description: 'Current user cart retrieved successfully',
    type: CartResponseDto,
  })
  async getCart(@GetUser('id') userId: string): Promise<CartResponseDto> {
    return await this.cartsService.getOrCreateCart(userId);
  }

  @Patch('items/:id')
  @ApiOperation({ summary: 'Update cart item quantity' })
  @ApiBody({ type: UpdateCartItemDto })
  @ApiResponse({
    status: 200,
    description: 'Cart item updated successfully',
    type: CartResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Cart item not found' })
  @ApiBadRequestResponse({
    description: 'Invalid quantity or product unavailable',
  })
  async updateCartItem(
    @Body() updateCartItemDto: UpdateCartItemDto,
    @GetUser('id') userId: string,
    @Param('id') id: string,
  ): Promise<CartResponseDto> {
    return await this.cartsService.updateCartItem(
      id,
      updateCartItemDto,
      userId,
    );
  }

  @Delete('items/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove item from cart' })
  @ApiResponse({
    status: 200,
    description: 'Cart item removed successfully',
    type: CartResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Cart item not found' })
  async removeFromCart(
    @GetUser('id') userId: string,
    @Param('id') id: string,
  ): Promise<CartResponseDto> {
    return await this.cartsService.removeFromCart(userId, id);
  }

  @Delete()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Clear cart' })
  @ApiResponse({
    status: 200,
    description: 'Cart cleared successfully',
    type: CartResponseDto,
  })
  async clearCart(@GetUser('id') userId: string): Promise<CartResponseDto> {
    return await this.cartsService.clearCart(userId);
  }

  @Post('merge')
  @ApiOperation({ summary: 'Merge guest cart with user cart' })
  @ApiBody({
    type: MergeCartDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Carts merged successfully',
    type: CartResponseDto,
  })
  async mergeCart(
    @Body() mergeCartDto: MergeCartDto,
    @GetUser('id') userId: string,
  ): Promise<CartResponseDto> {
    return await this.cartsService.mergeCart(userId, mergeCartDto.items);
  }
}
