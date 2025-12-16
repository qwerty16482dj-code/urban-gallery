import React from 'react';

// Словарь для перевода жанров
const GENRE_TRANSLATIONS = {
  'Painting': 'Живопись',
  'Digital': 'Digital', // Digital часто оставляют так, но можно "Цифровое"
  'Photo': 'Фото',
  'Sculpture': 'Скульптура',
  'Ceramics': 'Керамика',
  'Other': 'Другое'
};

const ArtCard = ({ art, onClick }) => {
  const handleImageError = (e) => {
    e.target.src = 'https://via.placeholder.com/60/333333/808080?text=Art';
  };

  const price = parseFloat(art.price) || 0;
  
  // Получаем русский текст или оставляем оригинал, если перевода нет
  // || art.genre нужен на случай, если жанр новый и его нет в словаре
  const genreKey = art.genre || 'Other';
  const genreText = GENRE_TRANSLATIONS[genreKey] || genreKey;

  return (
    <div 
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.03)', 
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px', padding: '12px', marginBottom: '12px',
        cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
        position: 'relative', overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#00ff88';
        e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 255, 136, 0.15)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Картинка */}
      <img 
        src={art.image_url} alt={art.title} onError={handleImageError}
        style={{
          width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover',
          marginRight: '16px', border: '1px solid rgba(255,255,255,0.1)'
        }}
      />

      <div style={{ flex: 1, overflow: 'hidden' }}>
        {/* Название */}
        <h4 style={{ margin: '0 0 8px', color: 'white', fontSize: '16px', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {art.title}
        </h4>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* ✨ ТЕГ НА РУССКОМ ЯЗЫКЕ */}
          <span style={{ 
            fontSize: '11px', fontWeight: '700', letterSpacing: '0.5px',
            color: '#00ff88', 
            background: 'rgba(0, 255, 136, 0.1)', 
            border: '1px solid rgba(0, 255, 136, 0.2)', 
            padding: '4px 10px', borderRadius: '20px',
            textTransform: 'uppercase'
          }}>
            {genreText}
          </span>
          
          {/* Цена */}
          <span style={{ color: 'white', fontWeight: '700', fontSize: '15px' }}>
            {price.toLocaleString()} <span style={{color: '#00ff88'}}>₴</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ArtCard;