// services/orderService.ts
import { api } from './api';
import { Order, OrderCreateDTO } from '../types';

export const orderService = {
  create: (userId: number, dto: OrderCreateDTO) => 
    api.post<Order>(`/orders?userId=${userId}`, dto),
  
  getAll: () => api.get<Order[]>('/orders/all'),
  
  getMyOrders: (userId: number) => api.get<Order[]>(`/orders/my?userId=${userId}`),
  
  getById: (id: string) => api.get<Order>(`/orders/${id}`),
  
  cancel: (id: string) => api.patch<Order>(`/orders/${id}/cancel`),
};