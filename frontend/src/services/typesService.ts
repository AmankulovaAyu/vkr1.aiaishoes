// services/typesService.ts
import { api } from './api';
import { Type } from '../types';

export const typesService = {
  getAll: () => api.get<Type[]>('/types'),
  getById: (id: number) => api.get<Type>(`/types/${id}`),
};