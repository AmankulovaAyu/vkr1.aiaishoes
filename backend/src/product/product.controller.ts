import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { ProductService } from '../product/product.service';
import {
  ProductCreateDTO,
  ProductUpdateDTO,
  ProductSaleDTO,
  ProductBestsellerDTO,
  ProductFilterDTO,
} from '../dto/request/product.dto';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  //ADMIN CREATE
  @Post()
  create(@Body() dto: ProductCreateDTO) {
    return this.productService.createProduct(dto);
  }

  /** PATCH /products/:id — обновить товар */
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: ProductUpdateDTO) {
    return this.productService.updateProduct(id, dto);
  }

  /** DELETE /products/:id — удалить товар */
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.deleteProduct(id);
  }

  /** PATCH /products/:id/sale — поставить / снять скидку */
  @Patch(':id/sale')
  setSale(@Param('id') id: string, @Body() dto: ProductSaleDTO) {
    return this.productService.setSale(id, dto);
  }

  /** PATCH /products/:id/bestseller — поставить / снять бестселлер */
  @Patch(':id/bestseller')
  setBestseller(@Param('id') id: string, @Body() dto: ProductBestsellerDTO) {
    return this.productService.setBestseller(id, dto);
  }

  // ─── PUBLIC ──────────────────────────────────────────────────────────────────

  /** GET /products — список товаров с фильтрами и пагинацией */
  @Get()
  findAll(@Query() filter: ProductFilterDTO) {
    return this.productService.findAll(filter);
  }

  /** GET /products/:id — один товар */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findById(id);
  }
}