// src/pages/CartPage/CartPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { api } from '../../services/api';
import './CartPage.css';

export const CartPage: React.FC = () => {
  const { items, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  // Добавляем управление шагами: Корзина -> Оплата -> Успех
  const [step, setStep] = useState<'cart' | 'payment' | 'success'>('cart');
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalPrice = items.reduce((sum, item) => {
    const priceToUse = item.product.isOnSale && item.product.discountPrice 
      ? item.product.discountPrice 
      : item.product.price;
    return sum + (priceToUse * item.quantity);
  }, 0);

  // ─── ШАГ 1: ОТПРАВКА ЗАКАЗА НА БЭКЕНД (Статус: Ожидает оплаты) ───
  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);
    try {
      const orderData = {
        address: address,
        phoneNumber: phone,
        totalPrice: totalPrice,
        items: items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
          size: item.size
        }))
      };

      // Отправляем заказ. Бэкенд вернет заказ со статусом PAYMENT_PENDING
      const res = await api.post('/orders', orderData);
      
      // Сохраняем ID заказа и переходим к экрану оплаты
      setCreatedOrderId(res.data.id);
      setStep('payment');
    } catch (error) {
      console.error('Ошибка при оформлении заказа:', error);
      alert('❌ Произошла ошибка при оформлении. Попробуйте еще раз.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── ШАГ 2: ИМИТАЦИЯ ОПЛАТЫ (Статус: Оплачен) ───
  const handlePayment = async () => {
    if (!createdOrderId) return;
    
    setIsSubmitting(true);
    try {
      // Дергаем новый роут для оплаты
      await api.patch(`/orders/${createdOrderId}/pay`);
      
      // Очищаем корзину и переходим к экрану успеха
      clearCart();
      setStep('success');
    } catch (error) {
      console.error(error);
      alert('❌ Ошибка при обработке платежа.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── ЭКРАН 3: УСПЕХ ───
  if (step === 'success') {
    return (
      <div className="cart-page container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h1 style={{ color: '#2ed573', fontSize: '64px', margin: '0 0 20px 0' }}>✓</h1>
        <h2 style={{ fontSize: '32px', color: 'var(--color-primary)', marginBottom: '15px' }}>Заказ успешно оплачен!</h2>
        <p style={{ fontSize: '18px', color: 'var(--color-text-muted)' }}>
          Мы уже начали его собирать. Номер вашего заказа: <strong>#{createdOrderId?.slice(-4)}</strong>
        </p>
        <button onClick={() => navigate('/catalog')} className="cart-btn-primary" style={{ marginTop: '30px', padding: '15px 30px', border: 'none', cursor: 'pointer' }}>
          Вернуться к покупкам
        </button>
      </div>
    );
  }

  // ─── ЭКРАН 2: ОПЛАТА ───
  if (step === 'payment') {
    return (
      <div className="cart-page container" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h1 className="cart-title">Оплата заказа</h1>
        <div className="cart-summary" style={{ top: 0, position: 'static' }}>
          <h2 style={{ textAlign: 'center', fontSize: '28px' }}>К оплате: {totalPrice.toLocaleString()} ₽</h2>
          
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '20px' }}>
            <p style={{ margin: '0 0 10px 0', color: 'var(--color-text-muted)', fontSize: '14px' }}>Тестовая банковская карта</p>
            <input type="text" disabled value="**** **** **** 0000" style={{ width: '100%', padding: '12px', marginBottom: '10px', background: '#f5f5f5', border: '1px solid #ddd', borderRadius: '4px' }} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" disabled value="12/26" style={{ width: '50%', padding: '12px', background: '#f5f5f5', border: '1px solid #ddd', borderRadius: '4px' }} />
              <input type="text" disabled value="***" style={{ width: '50%', padding: '12px', background: '#f5f5f5', border: '1px solid #ddd', borderRadius: '4px' }} />
            </div>
          </div>

          <button 
            onClick={handlePayment} 
            disabled={isSubmitting}
            style={{ width: '100%', padding: '15px', background: '#2ed573', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', fontSize: '18px', fontWeight: 'bold', cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
          >
            {isSubmitting ? 'Обработка...' : 'Подтвердить платеж'}
          </button>
        </div>
      </div>
    );
  }

  // ─── ЭКРАН 1: КОРЗИНА ───
  if (items.length === 0) {
    return (
      <div className="cart-empty container">
        <h2>Ваша корзина пуста 🛒</h2>
        <p>Самое время добавить в неё пару стильных туфель!</p>
        <button onClick={() => navigate('/catalog')} className="cart-btn-primary" style={{ border: 'none', padding: '15px 30px', cursor: 'pointer' }}>
          Перейти в каталог
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <h1 className="cart-title">Оформление заказа</h1>
      
      <div className="cart-layout">
        {/* Левая колонка: Список товаров */}
        <div className="cart-items">
          {items.map((item) => {
            const currentPrice = item.product.isOnSale && item.product.discountPrice 
              ? item.product.discountPrice 
              : item.product.price;

            return (
              <div key={`${item.product.id}-${item.size}`} className="cart-item">
                <img 
                  src={item.product.images?.[0] || 'https://via.placeholder.com/100'} 
                  alt={item.product.title} 
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <h3>{item.product.title}</h3>
                  <p>Размер: <strong>{item.size}</strong></p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                    <button 
                      type="button"
                      onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      style={{ padding: '2px 8px', cursor: 'pointer', border: '1px solid #ccc', background: '#fff', borderRadius: '4px' }}
                    >-</button>
                    <span>{item.quantity} шт.</span>
                    <button 
                      type="button"
                      onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                      style={{ padding: '2px 8px', cursor: 'pointer', border: '1px solid #ccc', background: '#fff', borderRadius: '4px' }}
                    >+</button>
                  </div>
                </div>

                <div className="cart-item-price">
                  <p style={{ fontWeight: 'bold', fontSize: '18px' }}>{currentPrice * item.quantity} ₽</p>
                  <button 
                    type="button"
                    onClick={() => removeFromCart(item.product.id, item.size)}
                    className="cart-remove-btn"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    ✕ Удалить
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Правая колонка: Форма оформления */}
        <div className="cart-summary">
          <h2>Итого: {totalPrice.toLocaleString()} ₽</h2>
          
          <form onSubmit={handleCheckout} className="checkout-form">
            <div className="form-group">
              <label>Телефон</label>
              <input 
                type="tel" 
                required 
                placeholder="+996-("
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label>Адрес доставки</label>
              <textarea 
                required 
                placeholder="Город, Улица, Дом, Квартира"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
              />
            </div>

            <button 
              type="submit" 
              className="cart-btn-primary" 
              disabled={isSubmitting}
              style={{ border: 'none', cursor: isSubmitting ? 'not-allowed' : 'pointer', width: '100%' }}
            >
              {isSubmitting ? 'Переход к оплате...' : 'Оформить заказ'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};