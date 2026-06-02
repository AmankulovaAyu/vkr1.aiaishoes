import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Order } from './order.entity';

export enum UserRole {
  CLIENT = 'client',
  ADMIN = 'admin',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  passwordHash!: string;

  @Column()
  name!: string; // Имя покупателя

  @Column({ nullable: true })
  phone!: string; // Телефон (нужен при оформлении заказа)

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.CLIENT,
  })
  role!: UserRole; // ← БЫЛО ПОТЕРЯНО, теперь поле объявлено

  @CreateDateColumn()
  createdAt!: Date;

  // Заказы пользователя
  @OneToMany(()=> Order, (order)=> order.user)
  orders!: Order[];


}
