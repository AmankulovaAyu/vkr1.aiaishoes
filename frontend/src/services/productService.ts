// services/productService.ts
import { api } from './api';
import { Product, ProductCreateDTO, ProductFilterDTO } from '../types';

export const productService = {
  // GET /products - получение всех товаров с фильтрами
  getAll: (filters?: ProductFilterDTO) => 
    api.get<{ data: Product[]; total: number }>('/products', { 
      params: filters 
    }),
  
  // GET /products/:id - получение товара по ID
  getById: (id: string) => api.get<Product>(`/products/${id}`),
  
  // POST /products - создание товара (только админ)
  create: (dto: ProductCreateDTO) => api.post<Product>('/products', dto),
  
  // PATCH /products/:id - обновление товара (только админ)
  update: (id: string, dto: Partial<ProductCreateDTO>) => 
    api.patch<Product>(`/products/${id}`, dto),
  
  // DELETE /products/:id - удаление товара (только админ)
  delete: (id: string) => api.delete<{ message: string }>(`/products/${id}`),
  
  // PATCH /products/:id/sale - управление скидкой (только админ)
  setSale: (id: string, isOnSale: boolean, discountPrice?: number) =>
    api.patch<Product>(`/products/${id}/sale`, { isOnSale, discountPrice }),
  
  // PATCH /products/:id/bestseller - управление хитом (только админ)
  setBestseller: (id: string, isBestseller: boolean) =>
    api.patch<Product>(`/products/${id}/bestseller`, { isBestseller }),
};