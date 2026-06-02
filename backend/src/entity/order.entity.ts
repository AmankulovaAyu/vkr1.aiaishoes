import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Product } from './product.entity';

export enum OrderStatus {
  NEW = 'new', // Только создан
  PAYMENT_PENDING = 'payment_pending', // Ожидает оплаты
  PAID = 'paid', // Оплачен
  PROCESSING = 'processing', // В обработке на складе
  SHIPPED = 'shipped', // Отправлен
  DELIVERED = 'delivered', // Доставлен
  CANCELLED = 'cancelled', // Отменён
  REFUNDED = 'refunded', // Возврат
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.NEW,
  })
  status!: OrderStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice!: number; // Итоговая сумма заказа

  @Column({ type: 'varchar', length: 500 })
  address!: string; // Адрес доставки

  @Column({ length: 20 })
  phoneNumber!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column({ type: 'varchar', nullable: true, name: 'payment_id' })
  payment_id!: string;

  // Связь с пользователем
  @ManyToOne(() => User, (user) => user.orders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  // Связь с товарами (наша связующая таблица)
  @ManyToMany(() => Product)
  @JoinTable({
    name: 'order_products',
    joinColumn: { name: 'order_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'product_id', referencedColumnName: 'id' },
  })
  products!: Product[];

  // 👇 То самое спасительное поле для сохранения количества товаров из корзины
  @Column({ type: 'jsonb', nullable: true })
  itemsData!: any;
}