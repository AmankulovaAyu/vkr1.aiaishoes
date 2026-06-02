import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from 'src/entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';  // ← ДОБАВИТЬ
import { UserCreateDTO, UserUpdateDTO } from 'src/dto/request/userCreate.dto';
import { UserRole } from 'src/entity/user.entity';
import { DeleteResponseDTO } from 'src/dto/response/deleteResponse.dto';
import { DeleteStatus } from 'src/common/enum/deleteResponse.enum';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // ─── СОЗДАТЬ ПОЛЬЗОВАТЕЛЯ ─────────────────────────────────────────────────────
  async createUser(dto: UserCreateDTO): Promise<User> {
    const candidate = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (candidate) {
      throw new ConflictException('Пользователь с таким email уже существует!');
    }

    // Хешируем пароль
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    return this.userRepository.save({
      email: dto.email,
      passwordHash: hashedPassword,  // ← сохраняем хеш, а не plain пароль
      name: dto.name || 'Новый Покупатель',
      phone: dto.phone,
      role: (dto.role as UserRole) || UserRole.CLIENT,
    });
  }

  // ─── ВСЕ ПОЛЬЗОВАТЕЛИ ────────────────────────────────────────────────────────
  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  // ─── ОДИН ПОЛЬЗОВАТЕЛЬ ───────────────────────────────────────────────────────
  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Пользователь с ID ${id} не найден`);
    }

    return user;
  }

  // ─── ОБНОВИТЬ ПОЛЬЗОВАТЕЛЯ ───────────────────────────────────────────────────
  async updateUser(id: number, dto: UserUpdateDTO): Promise<User> {
    const user = await this.findOne(id);

    Object.assign(user, {
      ...(dto.name && { name: dto.name }),
      ...(dto.phone !== undefined && { phone: dto.phone }),
      ...(dto.email && { email: dto.email }),
    });

    return this.userRepository.save(user);
  }

  async remove(id: number): Promise<DeleteResponseDTO> {
    const user = await this.findOne(id);
    try {
      await this.userRepository.remove(user);
      return new DeleteResponseDTO(String(id), user.email, DeleteStatus.SUCCESS);
    } catch {
      return new DeleteResponseDTO(String(id), user.email, DeleteStatus.ERROR);
    }
  }
}