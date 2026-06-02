import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { Order } from 'src/entity/order.entity';
import { Product } from 'src/entity/product.entity';
import { Type } from 'src/entity/types.entity';
import { User } from 'src/entity/user.entity';

export const typeormConfig: TypeOrmModuleAsyncOptions = {
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    type: 'postgres',
    host: config.get<string>('DB_HOST'),
    port: Number(config.get('DB_PORT')),
    username: config.get<string>('DB_USERNAME'),
    password: String(config.get('DB_PASSWORD')),
    database: config.get<string>('DB_NAME'),
    synchronize: true,
    entities: [User, Product, Order, Type],
  }),
};