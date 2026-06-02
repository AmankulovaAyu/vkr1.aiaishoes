import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthService } from '../auth/auth.service';
import { UserCreateDTO } from 'src/dto/request/userCreate.dto';
import { UserUpdateDTO } from 'src/dto/request/userCreate.dto';

@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,  // ← ДОБАВИТЬ ЭТО
  ) {}

  // POST /users/register — зарегистрировать пользователя
  @Post('register')
  async createUser(@Body() dto: UserCreateDTO) {
    const user = await this.userService.createUser(dto);
    const token = this.authService.generateToken(user);
    const { passwordHash, ...userWithoutPassword } = user;  // ← убираем пароль
    return { user: userWithoutPassword, token };
  }

  // GET /users/find — все пользователи (для админа)
  @Get('find')
  findAll() {
    return this.userService.findAll();
  }

  // GET /users/:id — один пользователь
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(Number(id));
  }

  // PATCH /users/:id — обновить профиль
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UserUpdateDTO) {
    return this.userService.updateUser(Number(id), dto);
  }

  // DELETE /users/:id — удалить пользователя
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(Number(id));
  }

}