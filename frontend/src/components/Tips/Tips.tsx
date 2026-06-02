// src/components/Tips/Tips.tsx
import React from 'react';
import './Tips.css';

export const Tips: React.FC = () => {
  const tipsData = [
    {
      id: 1,
      title: 'Как спасти замшу от дождя',
      text: 'Используйте водоотталкивающий спрей за 24 часа до выхода. Если обувь намокла, сушите её вдали от батарей, набив бумагой.',
      icon: '🌧️' 
    },
    {
      id: 2,
      title: 'Правильное хранение обуви',
      text: 'Не храните кожаную обувь в пластиковых пакетах. Используйте картонные коробки или тканевые пыльники, чтобы кожа дышала.',
      icon: '📦'
    },
    {
      id: 3,
      title: 'Уход за гладкой кожей',
      text: 'Регулярно очищайте от пыли мягкой щеткой и наносите питательный крем на основе пчелиного воска для сохранения блеска.',
      icon: '✨'
    }
  ];

  return (
    <section className="tips-section container">
      <h2 className="section-title">Журнал AiAi</h2>
      <p className="section-subtitle">Секреты ухода, чтобы обувь радовала вас дольше</p>
      
      <div className="tips-grid">
        {tipsData.map((tip) => (
          <div key={tip.id} className="tip-card">
            {/* Вот твой новый блок с иконкой */}
            <div className="tip-icon">
              <i>{tip.icon}</i>
            </div>
            <h3 className="tip-title">{tip.title}</h3>
            <p className="tip-text">{tip.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};