import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Type } from 'src/entity/types.entity';

@Injectable()
export class TypesService implements OnModuleInit {
  constructor(
    @InjectRepository(Type)
    private readonly typesRepository: Repository<Type>,
  ) {}

  // Автозаполнение категорий при старте
  async onModuleInit() {
    const count = await this.typesRepository.count();
    
    if (count === 0) {
      const defaultTypes = [
        {
          id: 1,
          type: 'Повседневная',
          description: 'Подходит для регулярной носки в разных ситуациях. К ней относятся, например, лоферы, мокасины, сандалии, шлепанцы.',
        },
        {
          id: 2,
          type: 'Деловая',
          description: 'Предназначена для офиса или формальных мероприятий. Часто изготавливается из качественных материалов, таких как кожа. Примеры: оксфорды, броги.',
        },
        {
          id: 3,
          type: 'Вечерняя',
          description: 'Нарядная обувь для особых мероприятий (свадеб, коктейльных вечеринок и т. д.). Может включать каблуки, блёстки и другие декоративные элементы. К ней относятся туфли на шпильке, босоножки, туфли на платформе.',
        },
        {
          id: 4,
          type: 'Спортивная',
          description: 'Предназначена для занятий спортом. К ней относятся кроссовки для бега, футбольные бутсы, баскетбольные и теннисные кроссовки.',
        },
        {
          id: 5,
          type: 'Специальная',
          description: 'Защищает ноги от стихии или предназначена для занятий определёнными видами деятельности. Примеры: рабочие ботинки, термозащитная обувь, лыжные ботинки.',
        },
      ];

      await this.typesRepository.save(defaultTypes);
      console.log('🌱 [Seed] Базовые категории обуви успешно загружены в БД!');
    }
  }

  // 👇 ВОТ ЭТИ ДВА МЕТОДА, КОТОРЫЕ ТРЕБУЕТ КОНТРОЛЛЕР:
  async findAll() {
    return await this.typesRepository.find();
  }

  async findOne(id: number) {
    return await this.typesRepository.findOne({ where: { id } });
  }
}