import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductService } from '../product/product.service'; 
import { ProductController } from '../product/product.controller'; 
import { Product } from '../entity/product.entity'; 
import { Order } from '../entity/order.entity'; 
import { Type } from 'src/entity/types.entity';


@Module({
  imports: [TypeOrmModule.forFeature([Product, Type])], 
  controllers: [ProductController],
  providers: [ProductService],
  exports: [ProductService], 
})
export class ProductModule {}