// src/components/SizeCalculator/SizeCalculator.tsx
import React, { useState } from 'react';
import './SizeCalculator.css';

export const SizeCalculator: React.FC = () => {
  const [footLength, setFootLength] = useState<string>('');
  const [resultSize, setResultSize] = useState<number | string | null>(null);

  const calculateSize = (e: React.FormEvent) => {
    e.preventDefault();
    const length = parseFloat(footLength.replace(',', '.')); // Меняем запятую на точку, если ввели так

    if (isNaN(length) || length < 20 || length > 30) {
      setResultSize('Введите корректную длину (от 20 до 30 см)');
      return;
    }

    // Логика расчета стандартных женских размеров (СНГ/EU)
    if (length <= 22.5) setResultSize(35);
    else if (length <= 23.0) setResultSize(36);
    else if (length <= 23.5) setResultSize(37);
    else if (length <= 24.0) setResultSize(38);
    else if (length <= 24.5) setResultSize(39);
    else if (length <= 25.0) setResultSize(40);
    else if (length <= 25.5) setResultSize(41);
    else setResultSize(42);
  };

  return (
    <section className="size-calculator-section">
      <div className="container calc-container">
        <div className="calc-info">
          <h2>Сомневаетесь в размере?</h2>
          <p>Поставьте ногу на лист бумаги, отметьте крайние точки (пятка и самый длинный палец) и измерьте расстояние между ними. Мы подберем идеальную колодку для вас.</p>
        </div>
        
        <div className="calc-form-wrapper">
          <form onSubmit={calculateSize} className="calc-form">
            <input 
              type="text" 
              placeholder="Длина стопы, см (например, 24.5)" 
              value={footLength}
              onChange={(e) => setFootLength(e.target.value)}
              className="calc-input"
            />
            <button type="submit" className="calc-btn">Узнать размер</button>
          </form>

          {resultSize && (
            <div className="calc-result">
              {typeof resultSize === 'number' ? (
                <>Ваш идеальный размер: <strong>{resultSize}</strong></>
              ) : (
                <span style={{ color: 'var(--color-error)' }}>{resultSize}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};