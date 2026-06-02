import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../components/ProductCard/ProductCard';

export interface CartItem {
  product: Product;
  size: number;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, size: number) => void;
  removeFromCart: (productId: string, size: number) => void;
  updateQuantity: (productId: string, size: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;      // ← ДОБАВЛЕНО
  totalPrice: number;      // ← ДОБАВЛЕНО
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // При загрузке страницы достаем корзину из памяти браузера
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart_items');
    return saved ? JSON.parse(saved) : [];
  });

  // Если корзина изменилась — сохраняем её обратно в память браузера
  useEffect(() => {
    localStorage.setItem('cart_items', JSON.stringify(items));
  }, [items]);

  // Добавить товар
  const addToCart = (product: Product, size: number) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(
        item => item.product.id === product.id && item.size === size
      );

      if (existingItem) {
        // Если такой товар с таким размером уже есть, просто +1 к количеству
        return prevItems.map(item =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Если нет — добавляем новый
      return [...prevItems, { product, size, quantity: 1 }];
    });
  };

  // Удалить конкретный товар (по ID и размеру)
  const removeFromCart = (productId: string, size: number) => {
    setItems(prevItems => 
      prevItems.filter(item => !(item.product.id === productId && item.size === size))
    );
  };

  // Изменить количество (+ или - в корзине)
  const updateQuantity = (productId: string, size: number, quantity: number) => {
    if (quantity < 1) return; // Не даем сделать количество меньше 1
    
    setItems(prevItems => 
      prevItems.map(item => 
        item.product.id === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Полностью очистить корзину (после оформления заказа)
  const clearCart = () => {
    setItems([]);
  };

  // ВЫЧИСЛЯЕМ ОБЩЕЕ КОЛИЧЕСТВО ТОВАРОВ В КОРЗИНЕ
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  // ВЫЧИСЛЯЕМ ОБЩУЮ СТОИМОСТЬ КОРЗИНЫ
  const totalPrice = items.reduce((sum, item) => {
    const price = item.product.isOnSale && item.product.discountPrice 
      ? item.product.discountPrice 
      : item.product.price;
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ 
      items, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      totalItems,   // ← ДОБАВЛЕНО
      totalPrice    // ← ДОБАВЛЕНО
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
};