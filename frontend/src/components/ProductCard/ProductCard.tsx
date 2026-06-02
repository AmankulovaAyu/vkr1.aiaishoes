import React, { useState } from 'react';
import { useCart } from '../../contexts/CartContext';
import './ProductCard.css';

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
  color: string;
  type_id?: string;
  type?: {
    id: string;
    type: string;
  };
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  
  // Убеждаемся, что выбранный размер существует, иначе берем первый из массива
  const [selectedSize, setSelectedSize] = useState<number>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : 0
  );
  
  const [isAdded, setIsAdded] = useState(false);

  const mainImage = product.images && product.images.length > 0 
    ? product.images[0] 
    : 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=300&auto=format&fit=crop';

  const handleAddToCart = () => {
    if (selectedSize === 0) {
      alert('Пожалуйста, выберите размер');
      return;
    }
    addToCart(product, selectedSize);
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="product-card">
      <div className="product-badges">
        {product.isBestseller && <span className="badge hot">Хит</span>}
        {product.isOnSale && <span className="badge sale">Sale</span>}
      </div>

      <div className="product-image-wrapper">
        <img src={mainImage} alt={product.title} />
      </div>

      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="product-brand">{product.brand}</p>

        <div className="product-size-selector">
          <select 
            value={selectedSize}
            onChange={(e) => setSelectedSize(Number(e.target.value))}
          >
            {product.sizes && product.sizes.map((size) => (
              // ИСПРАВЛЕНИЕ: уникальный ключ для каждого размера каждого товара
              <option key={`${product.id}-${size}`} value={size}>
                {size} размер
              </option>
            ))}
          </select>
        </div>

        <div className="product-price-row">
          {product.isOnSale && product.discountPrice ? (
            <>
              <span className="price-new">{Number(product.discountPrice).toLocaleString()} С</span>
              <span className="price-old">{Number(product.price).toLocaleString()} С</span>
            </>
          ) : (
            <span className="price-regular">{Number(product.price).toLocaleString()} С</span>
          )}
        </div>
        
        <button 
          onClick={handleAddToCart}
          disabled={product.stock === 0 || isAdded}
          className={`product-add-btn ${isAdded ? 'added' : ''} ${product.stock === 0 ? 'out-of-stock' : ''}`}
        >
          {isAdded ? '✓ В корзине' : (product.stock === 0 ? 'Нет в наличии' : 'В корзину')}
        </button>
      </div>
    </div>
  );
};