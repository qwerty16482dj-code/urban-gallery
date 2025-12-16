import React, { useState, useEffect } from 'react';
import MapView from './components/map/MapView';
import ArtList from './components/gallery/ArtList';
import FilterBar from './components/common/FilterBar';
import ProductView from './components/gallery/ProductView';
import AddArtModal from './components/gallery/AddArtModal';
import { useArtworks } from './hooks/useArtworks';
import { useGeoLocation } from './hooks/useGeoLocation';

function App() {
  // 1. Хуки данных
  const { artworks, loading, error } = useArtworks();
  const { location: userLocation, loading: geoLoading, getLocation } = useGeoLocation();

  // 2. Состояния фильтров
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState(''); 
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All'); 
  
  // 3. Состояния интерфейса
  const [filteredArtworks, setFilteredArtworks] = useState([]);
  const [visibleArtworks, setVisibleArtworks] = useState([]);
  const [selectedArt, setSelectedArt] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 50.4501, lng: 30.5234 });

  // --- НОВЫЕ ФУНКЦИИ-ОБРАБОТЧИКИ (чтобы не было наложений) ---

  // Открыть карточку товара (и закрыть модалку добавления)
  const openProductView = (art) => {
    setIsAddModalOpen(false); // Закрываем форму добавления
    setSelectedArt(art);      // Открываем карточку
  };

  // Открыть форму добавления (и закрыть карточку товара)
  const openAddModal = () => {
    setSelectedArt(null);     // Закрываем карточку
    setIsAddModalOpen(true);  // Открываем форму добавления
  };

  // --- ЛОГИКА ФИЛЬТРАЦИИ ---
  useEffect(() => {
    if (!artworks) return;

    const filtered = artworks.filter(art => {
      const matchSearch = art.title.toLowerCase().includes(search.toLowerCase());
      const matchGenre = selectedGenre === 'All' || art.genre === selectedGenre;
      const artPrice = parseFloat(art.price) || 0;
      const min = minPrice === '' ? 0 : parseFloat(minPrice);
      const max = maxPrice === '' ? Infinity : parseFloat(maxPrice);
      const matchPrice = artPrice >= min && artPrice <= max;

      return matchSearch && matchGenre && matchPrice;
    });

    setFilteredArtworks(filtered);
    
    if (visibleArtworks.length === 0 || search || minPrice || maxPrice || selectedGenre !== 'All') {
       setVisibleArtworks(filtered);
    }
  }, [artworks, search, minPrice, maxPrice, selectedGenre]);

  if (loading) return <div style={{background:'#121212', height:'100vh', color:'white', display:'flex', justifyContent:'center', alignItems:'center'}}>Загрузка галереи...</div>;
  if (error) return <div style={{color:'white', padding: 20}}>Ошибка: {error}</div>;

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#121212' }}>
      
      {/* 1. СЛОЙ КАРТЫ */}
      <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0 }}>
        <MapView 
          artworks={filteredArtworks} 
          setVisibleArtworks={setVisibleArtworks} 
          selectedArt={selectedArt} 
          onMarkerClick={openProductView} // <-- Используем новую функцию
          onMapMove={(center) => setMapCenter(center)}
          userLocation={userLocation}
        />
      </div>

      {/* 2. СЛОЙ ИНТЕРФЕЙСА */}
      <FilterBar 
        search={search} setSearch={setSearch} 
        minPrice={minPrice} setMinPrice={setMinPrice}
        maxPrice={maxPrice} setMaxPrice={setMaxPrice}
        selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre}
      />

      {/* Список картин сбоку */}
      <ArtList artworks={visibleArtworks} onArtClick={openProductView} /> {/* <-- Используем новую функцию */}

      {/* Детальная карточка товара */}
      {selectedArt && <ProductView art={selectedArt} onClose={() => setSelectedArt(null)} />}

      {/* Кнопка: Найти меня */}
<button 
        onClick={getLocation}
        title="Найти меня"
        style={{
          position: 'absolute', bottom: '100px', right: '30px',
          width: '50px', height: '50px', borderRadius: '50%',
          background: '#1a1a1a', border: '1px solid #333', color: 'white',
          boxShadow: '0 4px 10px rgba(0,0,0,0.5)', 
          cursor: 'pointer', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s'
        }}
        onMouseEnter={e => { e.target.style.background = '#333'; e.target.style.transform = 'scale(1.1)'; }}
        onMouseLeave={e => { e.target.style.background = '#1a1a1a'; e.target.style.transform = 'scale(1)'; }}
      >
        {geoLoading ? (
          /* Спиннер загрузки */
          <div style={{width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid #00ff88', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
        ) : (
          /* Красивая иконка прицела (SVG) */
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="22" y1="12" x2="18" y2="12"></line>
            <line x1="6" y1="12" x2="2" y2="12"></line>
            <line x1="12" y1="6" x2="12" y2="2"></line>
            <line x1="12" y1="22" x2="12" y2="18"></line>
          </svg>
        )}
      </button>
      {/* Кнопка: Добавить арт (+) */}
      <button 
        onClick={openAddModal} // <-- Используем новую функцию
        style={{...circleBtnStyle(30), background: '#00ff88', color: 'black', fontSize: '30px', boxShadow: '0 4px 20px rgba(0,255,136,0.4)'}}
      >
        +
      </button>

      {/* Модальное окно добавления */}
      {isAddModalOpen && (
        <AddArtModal 
          location={mapCenter} 
          onClose={() => setIsAddModalOpen(false)}
          onUploadComplete={() => window.location.reload()}
        />
      )}
    </div>
  );
}

// Вспомогательный стиль для круглых кнопок
const circleBtnStyle = (bottom) => ({
  position: 'absolute', bottom: `${bottom}px`, right: '30px',
  width: '50px', height: '50px', borderRadius: '50%',
  background: '#1a1a1a', border: '1px solid #333', color: 'white',
  boxShadow: '0 4px 10px rgba(0,0,0,0.5)', fontSize: '24px', cursor: 'pointer', zIndex: 1000,
  display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s'
});

export default App;