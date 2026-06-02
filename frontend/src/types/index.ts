// src/types/index.ts
export enum UserRole {
  CLIENT = 'client',
  ADMIN = 'admin',
}

export enum OrderStatus {
  NEW = 'new',
  PAYMENT_PENDING = 'payment_pending',
  PAID = 'paid',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export interface Type {
  id: number;
  type: string;
  description: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  discountPrice: number | null;
  sizes: number[];
  images: string[];
  isBestseller: boolean;
  isOnSale: boolean;
  stock: number;
  color?: string;
  type: Type;
  type_id?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Order {
  id: string;
  status: OrderStatus;
  totalPrice: number;
  address: string;
  phoneNumber: string;
  payment_id?: string;
  createdAt: string;
  updatedAt: string;
  user: User;
  products: Product[];
}

export interface User {
  id: number;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  img: string;
  size?: number;
  color?: string;
}

export interface OrderCreateDTO {
  address: string;
  phoneNumber: string;
  items: { productId: string; quantity: number }[];
}