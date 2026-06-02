import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import type { Relation } from 'typeorm';
import { Product } from './product.entity';

@Entity('types')
export class Type {
  @PrimaryGeneratedColumn()
  id!: number;

  // повседневная деловая вечерняя спортивная 
  @Column({ unique: true })
  type!: string; 

  @Column({ nullable: true })
  description!: string; 

  @OneToMany(() => Product, (product) => product.type)
  products!: Product[];
}
