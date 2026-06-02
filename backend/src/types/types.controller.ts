import { Controller, Get, Param } from '@nestjs/common';
import { TypesService } from './types.service';

@Controller('types')
export class TypesController {
  constructor(private readonly typesService: TypesService) {}


  @Get()
  findAll() {
    return this.typesService.findAll();
  }

  // Получить конкретную категорию по её ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.typesService.findOne(+id);
  }
}