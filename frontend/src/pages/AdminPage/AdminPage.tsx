import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './AdminPage.css';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'users'>('products');
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [types, setTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  
  // Стейт для картинок
  const [images, setImages] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    article: '', title: '', brand: '', description: '', price: '', stock: '', 
    type_id: '', color: '', sizes: '36,37,38,39', 
    isBestseller: false, isOnSale: false, discountPrice: ''
  });

  useEffect(() => {
    loadProducts(); loadOrders(); loadUsers(); loadTypes();
  }, []);

  const loadProducts = async () => {
    try { const res = await api.get('/products'); setProducts(res.data.data || res.data || []); } 
    catch (err) { console.error(err); }
  };
  const loadOrders = async () => {
    try { const res = await api.get('/orders/all'); setOrders(res.data || []); } 
    catch (err) { console.error(err); }
  };
  const loadUsers = async () => {
    try { const res = await api.get('/users/find'); setUsers(res.data || []); } 
    catch (err) { console.error(err); }
  };
  const loadTypes = async () => {
    try { const res = await api.get('/types'); setTypes(Array.isArray(res.data) ? res.data : res.data?.data || []); } 
    catch (err) { console.error(err); }
  };

  // 1. ФУНКЦИЯ ЗАГРУЗКИ ФОТО
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  // 2. ФУНКЦИЯ УДАЛЕНИЯ ФОТО (Добавлена сюда)
  const removeImage = (indexToRemove: number) => {
    setImages(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        article: formData.article,
        title: formData.title, brand: formData.brand, description: formData.description,
        price: Number(formData.price), stock: Number(formData.stock),
        type_id: Number(formData.type_id), color: formData.color,
        sizes: formData.sizes.split(',').map(s => s.trim()),
        images: images, 
        isBestseller: formData.isBestseller,
        isOnSale: formData.isOnSale,
        discountPrice: formData.isOnSale && formData.discountPrice ? Number(formData.discountPrice) : null,
      };

      if (editingProduct) await api.patch(`/products/${editingProduct.id}`, payload);
      else await api.post('/products', payload);
      
      resetForm(); loadProducts();
      alert('✅ Товар успешно сохранен!');
    } catch (error) { alert('❌ Ошибка сохранения.'); } 
    finally { setLoading(false); }
  };

  const resetForm = () => {
    setFormData({
      article: '', title: '', brand: '', description: '', price: '', stock: '', 
      type_id: '', color: '', sizes: '36,37,38,39', 
      isBestseller: false, isOnSale: false, discountPrice: ''
    });
    setImages([]); setEditingProduct(null);
  };

  const handleEditProduct = (p: any) => {
    setEditingProduct(p);
    setFormData({
      article: p.article || '', title: p.title, brand: p.brand, description: p.description,
      price: String(p.price), stock: String(p.stock), type_id: String(p.type_id),
      color: p.color || '', sizes: Array.isArray(p.sizes) ? p.sizes.join(',') : p.sizes,
      isBestseller: p.isBestseller || false, isOnSale: p.isOnSale || false,
      discountPrice: p.discountPrice ? String(p.discountPrice) : ''
    });
    setImages(p.images || []);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('Удалить товар?')) { try { await api.delete(`/products/${id}`); loadProducts(); } catch (e) { alert('Ошибка'); } }
  };

  return (
    <div className="admin-page container">
      <h1 className="admin-title">Панель администратора</h1>
      
      <div className="admin-tabs">
        <button className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>📦 Товары</button>
        <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>🛒 Заказы</button>
        <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>👥 Пользователи</button>
      </div>

      {activeTab === 'products' && (
        <div className="admin-card">
          <h2>{editingProduct ? '✏️ Редактирование товара' : '➕ Добавить новый товар'}</h2>
          <form onSubmit={handleSubmitProduct} className="admin-form">
            <div className="form-grid">
              <input type="text" placeholder="Артикул" value={formData.article} onChange={e => setFormData({...formData, article: e.target.value})} required />
              <input type="text" placeholder="Название" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
              <input type="text" placeholder="Бренд" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} required />
              <select value={formData.type_id} onChange={e => setFormData({...formData, type_id: e.target.value})} required>
                <option value="">Категория (Тип)...</option>
                {types.map(t => <option key={t.id} value={t.id}>{t.type}</option>)}
              </select>
              <input type="number" placeholder="Цена" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
              <input type="number" placeholder="Остаток" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
              <input type="text" placeholder="Размеры (через запятую: 36,37,38)" value={formData.sizes} onChange={e => setFormData({...formData, sizes: e.target.value})} required />
            </div>
            
            <div style={{ display: 'flex', gap: '20px', margin: '15px 0', alignItems: 'center' }}>
              <label><input type="checkbox" checked={formData.isBestseller} onChange={e => setFormData({...formData, isBestseller: e.target.checked})} /> 🔥 Хит продаж</label>
              <label><input type="checkbox" checked={formData.isOnSale} onChange={e => setFormData({...formData, isOnSale: e.target.checked})} /> 🏷️ Акция</label>
              {formData.isOnSale && (
                <input type="number" placeholder="Цена со скидкой" value={formData.discountPrice} onChange={e => setFormData({...formData, discountPrice: e.target.value})} style={{ padding: '5px' }} />
              )}
            </div>

            <textarea placeholder="Описание товара" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} required />
            
            {/* 3. ОБНОВЛЕННЫЙ БЛОК ДЛЯ КАРТИНОК С КРЕСТИКОМ */}
            <div style={{ margin: '15px 0' }}>
              <label>Фотографии товара:</label>
              <input type="file" multiple onChange={handleImageUpload} style={{ display: 'block', marginTop: '5px', marginBottom: '15px' }} />
              
              <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                {images.map((img, i) => (
                  <div key={i} style={{ position: 'relative', display: 'inline-block' }}>
                    <img 
                      src={img} 
                      alt="preview" 
                      style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #ccc' }} 
                    />
                    
                    {/* Кнопка-крестик для удаления */}
                    <button
                      type="button" 
                      onClick={() => removeImage(i)}
                      style={{
                        position: 'absolute',
                        top: '-8px',
                        right: '-8px',
                        background: '#ff4757',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '24px',
                        height: '24px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                      }}
                      title="Удалить фото"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <button type="submit" className="admin-submit-btn">{editingProduct ? 'Сохранить изменения' : 'Добавить товар'}</button>
            {editingProduct && <button type="button" onClick={resetForm} className="cancel-btn" style={{ marginLeft: '10px' }}>Отмена</button>}
          </form>

          <div style={{ marginTop: '30px' }}>
            <input type="text" placeholder="🔍 Поиск товаров..." onChange={(e) => setSearchQuery(e.target.value)} style={{ width: '100%', padding: '10px' }} />
            <table className="admin-table" style={{ width: '100%', marginTop: '15px' }}>
              <thead><tr><th>Артикул</th><th>Название</th><th>Цена</th><th>Действия</th></tr></thead>
              <tbody>
                {products.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.article?.toLowerCase().includes(searchQuery.toLowerCase())).map(p => (
                  <tr key={p.id}>
                    <td>{p.article}</td>
                    <td>{p.title} {p.isBestseller && '🔥'} {p.isOnSale && '🏷️'}</td>
                    <td>{p.price}₽</td>
                    <td>
                      <button onClick={() => handleEditProduct(p)} className="edit-btn">✏️</button>
                      <button onClick={() => handleDeleteProduct(p.id)} className="delete-btn">🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="admin-card">
          <table className="admin-table">
            <thead><tr><th>ID</th><th>Дата</th><th>Телефон</th><th>Статус</th><th>Сумма</th></tr></thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td>#{o.id.toString().slice(-4)}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td>{o.phoneNumber}</td>
                  <td>{o.status}</td>
                  <td>{o.totalPrice}₽</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="admin-card">
          <table className="admin-table">
            <thead><tr><th>ID</th><th>Email</th><th>Имя</th><th>Роль</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}><td>{u.id}</td><td>{u.email}</td><td>{u.name || 'Нет имени'}</td><td>{u.role}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};