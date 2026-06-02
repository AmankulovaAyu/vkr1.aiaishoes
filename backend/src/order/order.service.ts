import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from 'src/entity/order.entity';
import { Product } from 'src/entity/product.entity';
import { User } from 'src/entity/user.entity';
import { OrderCreateDTO } from 'src/dto/request/order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,

    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  // ─── СОЗДАТЬ ЗАКАЗ ────────────────────────────────────────────────────────────
  async createOrder(dto: OrderCreateDTO, userId: number): Promise<Order> {
    let totalPrice = 0;
    const orderProducts: Product[] = [];

    // Проходим по всем товарам из корзины
    for (const item of dto.items) {
      const product = await this.productRepository.findOne({
        where: { id: item.productId },
      });

      if (!product) {
        throw new NotFoundException(`Товар с ID ${item.productId} не найден`);
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Товара "${product.title}" на складе недостаточно. В наличии: ${product.stock} шт.`
        );
      }

      // Расчет цены с учетом скидки
      const price = product.isOnSale && product.discountPrice
        ? Number(product.discountPrice)
        : Number(product.price);

      totalPrice += price * item.quantity;
      orderProducts.push(product);

      // Списываем товар со склада (Резервируем под клиента)
      product.stock -= item.quantity;
      await this.productRepository.save(product);
    }

    // Сохраняем заказ + записываем количество в itemsData
    const order = this.orderRepository.create({
      address: dto.address,
      phoneNumber: dto.phoneNumber,
      totalPrice: totalPrice,
      // 👇 ИЗМЕНЕНО: Теперь заказ создается в статусе "Ожидает оплаты"
      status: OrderStatus.PAYMENT_PENDING, 
      user: { id: userId } as User,
      products: orderProducts,
      itemsData: dto.items,
    });

    return await this.orderRepository.save(order);
  }

  // ─── ВСЕ ЗАКАЗЫ ПОЛЬЗОВАТЕЛЯ ─────────────────────────────────────────────────
  async getUserOrders(userId: number): Promise<Order[]> {
    return this.orderRepository.find({
      where: { user: { id: userId } },
      relations: { products: true },
      order: { createdAt: 'DESC' },
    });
  }

  // ─── ОДИН ЗАКАЗ ПО ID ────────────────────────────────────────────────────────
  async getOrderById(orderId: string): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
      relations: { products: true, user: true },
    });

    if (!order) {
      throw new NotFoundException(`Заказ ${orderId} не найден`);
    }

    return order;
  }

  // ─── ОТМЕНИТЬ ЗАКАЗ ───────────────────────────────────────────────────────────
  async cancelOrder(orderId: string): Promise<Order> {
    const order = await this.getOrderById(orderId);

    if (order.status === OrderStatus.DELIVERED) {
      throw new BadRequestException('Нельзя отменить доставленный заказ');
    }

    if (order.status === OrderStatus.CANCELLED) {
      throw new BadRequestException('Заказ уже отменён');
    }

    // Возвращаем товары на склад честно (по сохраненным количествам)
    if (order.itemsData && Array.isArray(order.itemsData)) {
      for (const item of order.itemsData) {
        const product = await this.productRepository.findOne({
          where: { id: item.productId },
        });

        if (product) {
          product.stock += item.quantity; 
          await this.productRepository.save(product);
        }
      }
    } else {
      for (const product of order.products) {
        product.stock += 1;
        await this.productRepository.save(product);
      }
    }

    order.status = OrderStatus.CANCELLED;
    return this.orderRepository.save(order);
  }

  // ─── ВСЕ ЗАКАЗЫ (только для админа) ──────────────────────────────────────────
  async getAllOrders(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: { products: true, user: true },
      order: { createdAt: 'DESC' },
    });
  }

  // 👇 ДОБАВЛЕНО: МЕТОД ИМИТАЦИИ ОПЛАТЫ ЗАКАЗА ──────────────────────────────────
  async markAsPaid(orderId: string): Promise<Order> {
    const order = await this.getOrderById(orderId);

    // Блокируем двойную оплату или оплату уже отправленных заказов
    if (order.status !== OrderStatus.PAYMENT_PENDING && order.status !== OrderStatus.NEW) {
      throw new BadRequestException('Этот заказ не ожидает оплаты (уже оплачен или отменен)');
    }

    // Имитируем успешную транзакцию
    order.status = OrderStatus.PAID; 
    
    // Если в order.entity.ts есть поле payment_id, генерируем фейковый чек:
    order.payment_id = `PAY-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    return await this.orderRepository.save(order);
  }
}