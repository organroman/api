import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { CartResponseDto } from './dto/cart-response.dto';
import { CartItemResponseDto } from './dto/cart-item-response.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
import { CartItemDto } from './dto/merge-carts.dto';

@Injectable()
export class CartsService {
  constructor(private prisma: PrismaService) {}

  async getOrCreateCart(userId: string) {
    let cart = await this.prisma.cart.findFirst({
      where: {
        userId,
        checkedOut: false,
      },
      include: {
        cartItems: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: {
          userId,
        },
        include: {
          cartItems: {
            include: {
              product: true,
            },
          },
        },
      });
    }

    return this.formatCart(cart);
  }

  private formatCart(cart: any): CartResponseDto {
    const cartItems: CartItemResponseDto[] = cart.cartItems.map((item) => ({
      id: item.id,
      cartId: item.cartId,
      productId: item.productId,
      quantity: item.quantity,
      product: {
        ...item.product,
        price: Number(item.product.price),
      },
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));

    const totalPrice = cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return {
      id: cart.id,
      userId: cart.userId,
      cartItems,
      totalPrice,
      totalItems,
      createdAt: cart.createdAt,
      updatedAt: cart.updatedAt,
    };
  }

  async addToCart(
    addToCartDto: AddToCartDto,
    userId: string,
  ): Promise<CartResponseDto> {
    const { productId, quantity } = addToCartDto;

    // Check if the product exists and is available
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (!product.isActive) {
      throw new BadRequestException('Product is unavailable');
    }

    if (product.stock < quantity) {
      throw new BadRequestException('Product is out of stock');
    }

    const cart = await this.getOrCreateCart(userId);

    const existingItem = await this.prisma.cartItem.findUnique({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
    });

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;

      if (product.stock < newQuantity) {
        throw new BadRequestException('Product is out of stock');
      }

      await this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: newQuantity },
      });
    } else {
      await this.prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity,
        },
      });
    }
    return this.getOrCreateCart(userId);
  }

  async updateCartItem(
    id: string,
    updateCartItemDto: UpdateCartItemDto,
    userId: string,
  ): Promise<CartResponseDto> {
    const { quantity } = updateCartItemDto;
    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id },
      include: {
        cart: true,
        product: true,
      },
    });

    if (!cartItem || cartItem.cart.userId !== userId) {
      throw new NotFoundException('Cart item not found');
    }

    if (cartItem.product.stock < quantity) {
      throw new BadRequestException('Product is out of stock');
    }

    await this.prisma.cartItem.update({
      where: { id },
      data: { quantity },
    });

    return this.getOrCreateCart(userId);
  }

  async removeFromCart(userId: string, id: string): Promise<CartResponseDto> {
    const cartItem = await this.prisma.cartItem.findUnique({
      where: { id },
      include: {
        cart: true,
      },
    });

    if (!cartItem || cartItem.cart.userId !== userId) {
      throw new NotFoundException('Cart item not found');
    }

    await this.prisma.cartItem.delete({
      where: { id },
    });

    return this.getOrCreateCart(userId);
  }

  async clearCart(userId: string): Promise<CartResponseDto> {
    const cart = await this.prisma.cart.findFirst({
      where: {
        userId,
        checkedOut: false,
      },
    });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    await this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    return this.getOrCreateCart(userId);
  }

  async mergeCart(
    userId: string,
    items: CartItemDto[],
  ): Promise<CartResponseDto> {
    if (!items || items.length === 0) {
      return this.getOrCreateCart(userId);
    }

    for (const item of items) {
      try {
        await this.addToCart(
          {
            productId: item.productId,
            quantity: item.quantity,
          },
          userId,
        );
      } catch (error) {
        console.warn(
          `[CartService] failed to merge item ${item.productId}: ${error.message}`,
        );
      }
    }
    return this.getOrCreateCart(userId);
  }
}
