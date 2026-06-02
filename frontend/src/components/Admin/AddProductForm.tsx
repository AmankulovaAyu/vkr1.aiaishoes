import React, { useState, useEffect } from 'react';

export const AddProductForm = () => {
  // Указываем, что types — это массив любых объектов (чтобы TS не ругался на type.id)
  const [types, setTypes] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    article: '',
    title: '',
    brand: '',
    type_id: '',
    price: '',
    sizes: '', 
    stock: '',
    description: '',
    color: '',
    isBestseller: false,
    isOnSale: false,
    discountPrice: '',
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const response = await fetch('http://localhost:3000/types'); 
        const data = await response.json();
        setTypes(data);
      } catch (error) {
        console.error('Ошибка при загрузке категорий:', error);
      }
    };
    fetchTypes();
  }, []);

  // ДОБАВЛЕНО: Правильная типизация события (e: any), чтобы TS не блокировал сборку
  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    const payload = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      type_id: Number(formData.type_id),
      discountPrice: formData.isOnSale ? Number(formData.discountPrice) : undefined,
    };

    try {
      const token = localStorage.getItem('token'); 

      const response = await fetch('http://localhost:3000/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Ошибка при создании товара');
      }

      setMessage('✅ Товар успешно добавлен!');
      setFormData({
        article: '', title: '', brand: '', type_id: '', price: '', 
        sizes: '', stock: '', description: '', color: '', 
        isBestseller: false, isOnSale: false, discountPrice: ''
      });

    } catch (error: any) {
      // ДОБАВЛЕНО: (error: any), иначе TS выдает ошибку "Object is of type 'unknown'"
      setMessage(`❌ Ошибка: ${error.message}`);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h2>Добавить новый товар</h2>
      
      {message && <p style={{ fontWeight: 'bold', color: message.includes('✅') ? 'green' : 'red' }}>{message}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <input type="text" name="article" placeholder="Артикул (например: molt123)" value={formData.article} onChange={handleChange} required />
        <input type="text" name="title" placeholder="Название (например: Air Force 1)" value={formData.title} onChange={handleChange} required />
        <input type="text" name="brand" placeholder="Бренд (например: Nike)" value={formData.brand} onChange={handleChange} required />

        <select name="type_id" value={formData.type_id} onChange={handleChange} required>
          <option value="" disabled>-- Выберите категорию --</option>
          {types.map((type: any) => ( // ДОБАВЛЕНО: (type: any)
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>

        <div style={{ display: 'flex', gap: '10px' }}>
          <input type="number" name="price" placeholder="Цена (сом)" value={formData.price} onChange={handleChange} required style={{ flex: 1 }} />
          <input type="text" name="sizes" placeholder="Размеры (например: 36-39)" value={formData.sizes} onChange={handleChange} required style={{ flex: 1 }} />
          <input type="number" name="stock" placeholder="Кол-во на складе" value={formData.stock} onChange={handleChange} required style={{ flex: 1 }} />
        </div>

        <input type="text" name="color" placeholder="Цвет (например: белый)" value={formData.color} onChange={handleChange} />
        <textarea name="description" placeholder="Описание товара..." value={formData.description} onChange={handleChange} rows={3} />

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <label>
            <input type="checkbox" name="isBestseller" checked={formData.isBestseller} onChange={handleChange} />
            🔥 Хит продаж
          </label>
          
          <label>
            <input type="checkbox" name="isOnSale" checked={formData.isOnSale} onChange={handleChange} />
            🏷️ На акции
          </label>
        </div>

        {formData.isOnSale && (
          <input 
            type="number" 
            name="discountPrice" 
            placeholder="Новая цена со скидкой (сом)" 
            value={formData.discountPrice} 
            onChange={handleChange} 
            required 
            style={{ borderColor: 'red' }}
          />
        )}

        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
          Сохранить товар в базу
        </button>
      </form>
    </div>
  );
};