export class UserCreateDTO {
  email!: string;
  password!: string;
  name!: string;
  role?: string;
  phone?: string;
}

export class UserUpdateDTO {
  name?: string;
  phone?: string;
  email?: string;
}