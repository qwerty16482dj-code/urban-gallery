import React from 'react';
import ArtCard from './ArtCard';
import { FaCity } from 'react-icons/fa'; // Используем FontAwesome

const ArtList = ({ artworks, onArtClick }) => {
  return (
    <div style={{
      position: 'absolute', top: '20px', left: '20px', width: '340px', maxHeight: 'calc(100vh - 40px)',
      overflowY: 'auto', background: 'rgba(18, 18, 18, 0.75)', backdropFilter: 'blur(25px) saturate(180%)',
      padding: '25px 20px', borderRadius: '24px', zIndex: 100,
      boxShadow: '0 20px 40px rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.08)'
    }} className="hide-scrollbar">
      
      <h2 style={{ marginTop: 0, color: 'white', fontSize: '22px', marginBottom: '20px', fontWeight: '800', letterSpacing: '-0.5px' }}>
        Urban Gallery <span style={{fontSize: '16px', color: '#666', fontWeight: 'normal', marginLeft: '8px'}}>({artworks.length})</span>
      </h2>
      
      {artworks.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#666', padding: '60px 0' }}>
          <FaCity size={64} color="#333" style={{ marginBottom: '20px' }} />
          <p style={{ fontSize: '16px', margin: 0 }}>В этой области пусто.</p>
          <p style={{ fontSize: '14px', marginTop: '10px', color: '#888' }}>Подвигай карту или измени фильтры.</p>
        </div>
      ) : (
        <div style={{ paddingBottom: '20px' }}>
          {artworks.map(art => (
            <ArtCard key={art.id} art={art} onClick={() => onArtClick(art)} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ArtList;