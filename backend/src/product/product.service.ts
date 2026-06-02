import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from 'src/entity/product.entity';
import { Type } from 'src/entity/types.entity';
import {
  ProductCreateDTO,
  ProductUpdateDTO,
  ProductSaleDTO,
  ProductBestsellerDTO,
  ProductFilterDTO,
} from 'src/dto/request/product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    
    @InjectRepository(Type)
    private typeRepository: Repository<Type>,
  ) {}

  // ─── СОЗДАНИЕ ТОВАРА (админ) ──────────────────────────────────────────────────
  async createProduct(dto: ProductCreateDTO): Promise<Product> {
    if (!dto.type_id) {
      throw new BadRequestException('ID категории (type_id) обязателен');
    }
    const type = await this.typeRepository.findOne({ where: { id: dto.type_id } });
    if (!type) {
      throw new BadRequestException(`Категория с ID ${dto.type_id} не найдена`);
    }

    let parsedSizes: number[] = [];
    if (typeof dto.sizes === 'string') {
      if (dto.sizes.includes('-')) {
        const [min, max] = dto.sizes.split('-').map(s => parseInt(s.trim(), 10));
        if (isNaN(min) || isNaN(max) || min > max) {
          throw new BadRequestException('Неверный формат диапазона размеров. Пример: "36-39"');
        }
        for (let i = min; i <= max; i++) parsedSizes.push(i);
      } else if (dto.sizes.includes(',')) {
        parsedSizes = dto.sizes.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
      } else {
        const size = parseInt(dto.sizes.trim(), 10);
        if (!isNaN(size)) parsedSizes.push(size);
      }
    } else if (Array.isArray(dto.sizes)) {
      parsedSizes = dto.sizes;
    }

    if (parsedSizes.length === 0) {
      throw new BadRequestException('Не удалось определить размеры товара');
    }

    const product = this.productRepository.create({
      article: dto.article, 
      title: dto.title,
      brand: dto.brand,
      description: dto.description,
      price: dto.price,
      discountPrice: dto.discountPrice, // Убрали || null
      sizes: parsedSizes,
      images: dto.images || [],
      isBestseller: dto.isBestseller ?? false,
      isOnSale: dto.isOnSale ?? false,
      stock: dto.stock ?? 0,
      color: dto.color,
      type: type, 
    });

    // ВОТ ЭТУ СТРОЧКУ И СКОБКУ ТЫ ПОТЕРЯЛА:
    return await this.productRepository.save(product);
  }

  // ─── ОБНОВИТЬ ТОВАР (админ) ───────────────────────────────────────────────────
  async updateProduct(id: string, dto: ProductUpdateDTO): Promise<Product> {
    const product = await this.findById(id);

    if (dto.type_id) {
      const type = await this.typeRepository.findOne({ where: { id: dto.type_id } });
      if (!type) throw new BadRequestException(`Категория ${dto.type_id} не найдена`);
      product.type = type;
    }

    Object.assign(product, {
      ...(dto.title && { title: dto.title }),
      ...(dto.article && { article: dto.article }),
      ...(dto.brand && { brand: dto.brand }),
      ...(dto.description !== undefined && { description: dto.description }),
      ...(dto.price && { price: dto.price }),
      ...(dto.sizes && { sizes: dto.sizes }),
      ...(dto.stock !== undefined && { stock: dto.stock }),
      ...(dto.color && { color: dto.color }),
      ...(dto.images && { images: dto.images }),
    });

    return await this.productRepository.save(product);
  }

  // ─── УДАЛЕНИЕ ТОВАРА (админ) ──────────────────────────────────────────────────
  async deleteProduct(id: string): Promise<{ message: string }> {
    const product = await this.findById(id);
    await this.productRepository.remove(product);
    return { message: `Товар "${product.title}" удалён` };
  }

  // ─── ПОСТАВИТЬ / СНЯТЬ СКИДКУ (админ) ────────────────────────────────────────
  async setSale(id: string, dto: ProductSaleDTO): Promise<Product> {
    const product = await this.findById(id);

    if (dto.isOnSale && !dto.discountPrice) {
      throw new BadRequestException('Укажи discountPrice при включении скидки');
    }

    product.isOnSale = dto.isOnSale;
   product.discountPrice = dto.isOnSale ? dto.discountPrice! : (null as any);

    return await this.productRepository.save(product);
  }

  // ─── ПОСТАВИТЬ / СНЯТЬ БЕСТСЕЛЛЕР (админ) ────────────────────────────────────
  async setBestseller(id: string, dto: ProductBestsellerDTO): Promise<Product> {
    const product = await this.findById(id);
    product.isBestseller = dto.isBestseller;
    return await this.productRepository.save(product);
  }

  // ─── ПОЛУЧИТЬ ОДИН ТОВАР ─────────────────────────────────────────────────────
  async findById(id: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: { type: true },
    });

    if (!product) {
      throw new NotFoundException(`Товар с ID ${id} не найден`);
    }

    return product;
  }

  // ─── ПОЛУЧИТЬ ВСЕ ТОВАРЫ С ФИЛЬТРАМИ ─────────────────────────────────────────
  async findAll(filter: ProductFilterDTO): Promise<{ data: Product[]; total: number }> {
    const page = filter.page ?? 1;
    const limit = filter.limit ?? 20;

    const query = this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.type', 'type');

    if (filter.type_id) {
      query.andWhere('type.id = :type_id', { type_id: filter.type_id });
    }
    if (filter.brand) {
      query.andWhere('product.brand = :brand', { brand: filter.brand });
    }
    if (filter.color) {
      query.andWhere('product.color = :color', { color: filter.color });
    }
    if (filter.isOnSale !== undefined) {
      query.andWhere('product.isOnSale = :isOnSale', { isOnSale: filter.isOnSale });
    }
    if (filter.isBestseller !== undefined) {
      query.andWhere('product.isBestseller = :isBestseller', { isBestseller: filter.isBestseller });
    }
    if (filter.minPrice !== undefined) {
      query.andWhere('product.price >= :minPrice', { minPrice: filter.minPrice });
    }
    if (filter.maxPrice !== undefined) {
      query.andWhere('product.price <= :maxPrice', { maxPrice: filter.maxPrice });
    }
    if (filter.size !== undefined) {
      query.andWhere(`product.sizes::jsonb @> :size`, { size: JSON.stringify([filter.size]) });
    }

    query.andWhere('product.stock > 0');
    query.orderBy('product.createdAt', 'DESC');
    query.skip((page - 1) * limit).take(limit);

    const [data, total] = await query.getManyAndCount();
    return { data, total };
  }
}