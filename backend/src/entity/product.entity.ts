import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Type } from './types.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  // 👇 1. НОВОЕ ПОЛЕ: Артикул (маркировка, например, molt123)
  // Сделали уникальным, чтобы артикулы не повторялись
  @Column({ unique: true })
  article!: string;

  @Column()
  title!: string; // Название: "Air Force 1"

  @Column()
  brand!: string; // Бренд: "Nike"

  @Column({ type: 'text', nullable: true })
  description!: string; // Описание товара для страницы просмотра

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: number; // Основная цена

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  discountPrice!: number; // Акционная цена

  // Размеры хранятся как JSON-массив: [36, 37, 38, 39]
  @Column({ type: 'json' })
  sizes!: number[];

  // Массив ссылок на фото товара
  @Column({ type: 'json', nullable: true })
  images!: string[]; 

  @Column({ default: false })
  isBestseller!: boolean; // Хит продаж

  @Column({ default: false })
  isOnSale!: boolean; // На акции

  @Column({ default: 0 })
  stock!: number; // Остаток на складе

  @Column({ nullable: true })
  color!: string;

  // Добавили nullable: false. Теперь БД не даст сохранить товар без типа!
  @ManyToOne(() => Type, (type) => type.products, { nullable: false })
  @JoinColumn({ name: 'type_id' })
  type!: Type;
  
  @CreateDateColumn()
  createdAt!: Date;
}