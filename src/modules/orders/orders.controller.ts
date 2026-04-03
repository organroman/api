import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
  ApiTooManyRequestsResponse,
  getSchemaPath,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/role.guard';
import { OrdersService } from './orders.service';
import {
  ModerateThrottle,
  RelaxedThrottle,
} from 'src/common/decorators/custom-throttler.decorator';
import { CreateOrderDto } from './dto/create-order.dto';
import {
  OrderApiResponseDto,
  OrderResponseDto,
  PaginatedOrdersResponseDto,
} from './dto/order-response.dto';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles.decorator';
import { QueryOrderDto } from './dto/query-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@ApiTags('orders')
@ApiBearerAuth('JWT-Auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ModerateThrottle()
  @ApiOperation({ summary: 'Create a new order' })
  @ApiBody({
    type: CreateOrderDto,
  })
  @ApiCreatedResponse({
    description: 'The order has been successfully created.',
    type: OrderApiResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid order data' })
  @ApiNotFoundResponse({ description: 'Cart not found or empty' })
  @ApiTooManyRequestsResponse({
    description: 'Too many requests, please try again later',
  })
  async create(
    @Body() createOrderDto: CreateOrderDto,
    @GetUser('id') userId: string,
  ) {
    return await this.ordersService.create(userId, createOrderDto);
  }

  @Get()
  @Roles(Role.ADMIN)
  @RelaxedThrottle()
  @ApiOperation({ summary: 'Get all orders (admin only)' })
  @ApiQuery({
    name: 'status',
    required: false,
    type: String,
    example: 'PENDING',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiResponse({
    description: 'List of orders',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: { $ref: getSchemaPath(OrderResponseDto) },
        },
        total: { type: 'number' },
        page: { type: 'number' },
        limit: { type: 'number' },
      },
    },
  })
  @ApiForbiddenResponse({ description: 'Forbidden. Admins only.' })
  async findAllForAdmin(@Query() query: QueryOrderDto) {
    return await this.ordersService.findAllForAdmin(query);
  }

  @Get()
  @RelaxedThrottle()
  @ApiOperation({ summary: 'Get all orders for the authenticated user' })
  @ApiQuery({
    name: 'status',
    required: false,
    type: String,
    example: 'PENDING',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiOkResponse({
    description: 'List of orders for the authenticated user',
    type: PaginatedOrdersResponseDto,
  })
  async findAll(@Query() query: QueryOrderDto, @GetUser('id') userId: string) {
    return await this.ordersService.findAll(userId, query);
  }

  @Get('admin/:id')
  @Roles(Role.ADMIN)
  @RelaxedThrottle()
  @ApiOperation({ summary: 'Get order by ID (admin only)' })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier for the order',
  })
  @ApiOkResponse({
    description: 'The order details',
    type: OrderApiResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Order not found' })
  @ApiForbiddenResponse({ description: 'Forbidden. Admins only.' })
  async findOneForAdmin(@Param('id') id: string) {
    return await this.ordersService.findOne(id);
  }

  @Get(':id')
  @RelaxedThrottle()
  @ApiOperation({ summary: 'Get order by ID for the authenticated user' })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier for the order',
  })
  @ApiOkResponse({
    description: 'The order details',
    type: OrderApiResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Order not found' })
  async findOne(@Param('id') id: string, @GetUser('id') userId: string) {
    return await this.ordersService.findOne(id, userId);
  }

  // Admin update order

  @Patch('admin/:id')
  @Roles(Role.ADMIN)
  @ModerateThrottle()
  @ApiOperation({ summary: 'Update order status (admin only)' })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier for the order',
  })
  @ApiBody({
    type: UpdateOrderDto,
  })
  @ApiOkResponse({
    description: 'The order status has been successfully updated.',
    type: OrderApiResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Order not found' })
  @ApiForbiddenResponse({ description: 'Forbidden. Admins only.' })
  async updateAdmin(
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return await this.ordersService.update(id, updateOrderDto);
  }

  // User update order (cancel)
  @Patch(':id')
  @ModerateThrottle()
  @ApiOperation({ summary: 'Update user own order (cancel)' })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier for the order',
  })
  @ApiBody({
    type: UpdateOrderDto,
  })
  @ApiOkResponse({
    description: 'The order status has been successfully updated.',
    type: OrderApiResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Order not found' })
  async update(
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderDto,
    @GetUser('id') userId: string,
  ) {
    return await this.ordersService.update(id, updateOrderDto, userId);
  }

  // Cancel order (admin)
  @Delete('admin/:id')
  @Roles(Role.ADMIN)
  @ModerateThrottle()
  @ApiOperation({ summary: 'Delete an order (admin only)' })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier for the order',
  })
  @ApiOkResponse({
    description: 'The order has been successfully deleted.',
    type: OrderApiResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Order not found' })
  @ApiForbiddenResponse({ description: 'Forbidden. Admins only.' })
  async cancelAdmin(@Param('id') id: string) {
    return await this.ordersService.cancel(id);
  }

  // Cancel order (user)
  @Delete(':id')
  @ModerateThrottle()
  @ApiOperation({ summary: 'Cancel user own order' })
  @ApiParam({
    name: 'id',
    description: 'Unique identifier for the order',
  })
  @ApiOkResponse({
    description: 'The order has been successfully cancelled.',
    type: OrderApiResponseDto,
  })
  @ApiNotFoundResponse({ description: 'Order not found' })
  async cancel(@Param('id') id: string, @GetUser('id') userId: string) {
    return await this.ordersService.cancel(id, userId);
  }
}
