import React from 'react';
// Импортируем из FontAwesome
import { FaSearch } from 'react-icons/fa';

const GENRES = [
  { id: 'All', label: 'Все' },
  { id: 'Painting', label: 'Живопись' },
  { id: 'Digital', label: 'Digital' },
  { id: 'Photo', label: 'Фото' },
  { id: 'Sculpture', label: 'Скульптура' },
  { id: 'Ceramics', label: 'Керамика' },
];

const FilterBar = ({ search, setSearch, minPrice, setMinPrice, maxPrice, setMaxPrice, selectedGenre, setSelectedGenre }) => {
  return (
    <div style={{
      position: 'absolute', top: '20px', left: '420px', right: '20px', 
      display: 'flex', flexDirection: 'column', gap: '12px', pointerEvents: 'none', zIndex: 200
    }}>
      
      {/* ВЕРХНИЙ РЯД */}
      <div style={{
        height: '64px',
        background: 'rgba(18, 18, 18, 0.8)', backdropFilter: 'blur(25px) saturate(180%)',
        borderRadius: '20px',
        display: 'flex', alignItems: 'center', padding: '0 24px', pointerEvents: 'auto',
        border: '1px solid rgba(255,255,255,0.08)', gap: '20px', color: 'white',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        
        {/* 🔍 Поиск */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '12px' }}>
          <FaSearch size={18} color="rgba(255,255,255,0.6)" style={{ marginRight: '12px' }} />
          
          <input 
            type="text" placeholder="Найти арт..." 
            value={search} onChange={(e) => setSearch(e.target.value)}
            style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '16px', width: '100%', outline: 'none', fontWeight: '500' }}
          />
        </div>

        {/* 💰 Цена */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingLeft: '20px', borderLeft: '2px solid rgba(255,255,255,0.1)' }}>
          <span style={{ fontSize: '12px', color: '#888', fontWeight: '600', textTransform: 'uppercase', marginRight: '5px' }}>Цена:</span>
          <div style={priceInputWrapper}>
            <span style={{color: '#666', fontSize: '12px', marginRight: '4px'}}>от</span>
            <input type="number" placeholder="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} style={priceInputStyle} />
          </div>
          <span style={{color: '#666'}}>-</span>
          <div style={priceInputWrapper}>
            <span style={{color: '#666', fontSize: '12px', marginRight: '4px'}}>до</span>
            <input type="number" placeholder="∞" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} style={priceInputStyle} />
          </div>
          <span style={{ color: '#00ff88', fontWeight: 'bold', fontSize: '14px', marginLeft: '5px' }}>₴</span>
        </div>
      </div>

      {/* НИЖНИЙ РЯД */}
      <div style={{ display: 'flex', gap: '8px', pointerEvents: 'auto', overflowX: 'auto', padding: '4px 0 10px', scrollbarWidth: 'none' }}>
        {GENRES.map(g => {
          const isActive = selectedGenre === g.id;
          return (
            <button
              key={g.id}
              onClick={() => setSelectedGenre(g.id)}
              style={{
                padding: '10px 20px', borderRadius: '30px',
                border: `1px solid ${isActive ? '#00ff88' : 'rgba(255,255,255,0.1)'}`,
                background: isActive ? 'rgba(0, 255, 136, 0.15)' : 'rgba(18, 18, 18, 0.8)',
                color: isActive ? '#00ff88' : 'white',
                cursor: 'pointer', fontWeight: isActive ? '800' : '600', fontSize: '14px',
                transition: 'all 0.2s', whiteSpace: 'nowrap', backdropFilter: 'blur(10px)',
                boxShadow: isActive ? '0 0 15px rgba(0,255,136,0.2)' : 'none'
              }}
            >
              {g.label}
            </button>
          )
        })}
      </div>
    </div>
  );
};

const priceInputWrapper = { display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' };
const priceInputStyle = { background: 'transparent', border: 'none', color: 'white', fontSize: '14px', width: '50px', outline: 'none', fontWeight: 'bold', textAlign: 'center' };

export default FilterBar;