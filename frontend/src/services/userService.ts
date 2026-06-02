// services/userService.ts
import { api } from './api';
import { User, UserCreateDTO, UserUpdateDTO } from '../types';

export const userService = {
  register: (dto: UserCreateDTO) => api.post<User>('/users/register', dto),
  getAll: () => api.get<User[]>('/users/find'),
  getById: (id: number) => api.get<User>(`/users/${id}`),
  update: (id: number, dto: UserUpdateDTO) => api.patch<User>(`/users/${id}`, dto),
  delete: (id: number) => api.delete(`/users/${id}`),
};