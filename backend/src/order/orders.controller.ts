// src/order/orders.controller.ts
import { Controller, Get, Post, Patch, Body, Param } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderCreateDTO } from 'src/dto/request/order.dto';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async createOrder(@Body() dto: OrderCreateDTO) {
    const userId = 1; 
    return await this.orderService.createOrder(dto, userId);
  }

  @Get('all')
  async getAllOrders() {
    return await this.orderService.getAllOrders();
  }

  @Get('my')
  async getUserOrders() {
    const userId = 1;
    return await this.orderService.getUserOrders(userId);
  }

  @Get(':id')
  async getOrderById(@Param('id') id: string) {
    return await this.orderService.getOrderById(id);
  }

  @Patch(':id/cancel')
  async cancelOrder(@Param('id') id: string) {
    return await this.orderService.cancelOrder(id);
  }

  // 👇 ДОБАВЛЯЕМ НОВЫЙ РОУТ ДЛЯ ОПЛАТЫ
  @Patch(':id/pay')
  async payOrder(@Param('id') id: string) {
    return await this.orderService.markAsPaid(id);
  }
}