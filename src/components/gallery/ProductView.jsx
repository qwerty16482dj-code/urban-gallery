import React, { useEffect, useState } from 'react';
// Импортируем из FontAwesome
import { FaMapMarkerAlt, FaPalette, FaUser, FaTimes } from 'react-icons/fa';

const ProductView = ({ art, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  if (!art) return null;

  const artistName = art.genre === 'Digital' ? 'Alex Cyber' : 'Maria Art';
  const artistAvatar = `https://ui-avatars.com/api/?name=${artistName}&background=random&color=fff`;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 2000, pointerEvents: 'none',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'
    }}>
      <div onClick={handleClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)', opacity: isVisible ? 1 : 0, transition: 'opacity 0.3s', pointerEvents: 'auto' }} />

      <div className="hide-scrollbar" style={{
          position: 'relative', width: '100%', height: '85vh', background: '#121212',
          borderTopLeftRadius: '24px', borderTopRightRadius: '24px',
          transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)', pointerEvents: 'auto', overflowY: 'auto', overflowX: 'hidden'
        }}>
        
        {/* Кнопка закрыть */}
        <button onClick={handleClose} style={{
          position: 'fixed', top: '20px', right: '20px', zIndex: 50,
          background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', 
          color: 'white', width: '40px', height: '40px', borderRadius: '50%', 
          cursor: 'pointer', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <FaTimes size={20} />
        </button>

        {/* PARALLAX IMAGE */}
        <div style={{ position: 'sticky', top: 0, left: 0, width: '100%', height: '50vh', zIndex: 0 }}>
           <img src={art.image_url} alt={art.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '200px', background: 'linear-gradient(to top, #121212, transparent)' }} />
        </div>

        {/* КОНТЕНТ */}
        <div style={{ position: 'relative', zIndex: 10, background: '#121212', padding: '20px 30px 80px', minHeight: '60vh', boxShadow: '0 -20px 50px rgba(0,0,0,1)' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
            <h1 style={{ margin: 0, fontSize: '36px', color: 'white', lineHeight: '1.1' }}>{art.title}</h1>
            <span style={{ fontSize: '28px', color: '#00ff88', fontWeight: '800', textShadow: '0 0 15px rgba(0,255,136,0.3)' }}>{art.price} ₴</span>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
             <span style={tagStyle}>
                <FaMapMarkerAlt size={14} style={{ marginRight: 6, color: '#888' }} />
                {Math.random() > 0.5 ? 'Киев, Подол' : 'Киев, Центр'}
             </span>
             <span style={{...tagStyle, color: '#00ff88', background: 'rgba(0,255,136,0.1)', borderColor: 'rgba(0,255,136,0.2)' }}>
                <FaPalette size={14} style={{ marginRight: 6, color: '#00ff88' }} />
                {art.genre || 'Art'}
             </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: '#1e1e1e', borderRadius: '16px', marginBottom: '30px' }}>
            <img src={artistAvatar} alt="Artist" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
            <div>
              <div style={{ fontSize: '12px', color: '#888' }}>Автор работы</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: 'white' }}>{artistName}</div>
            </div>
            <button style={{ marginLeft: 'auto', background: 'transparent', border: '1px solid #444', color: '#ccc', padding: '8px 12px', borderRadius: '20px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <FaUser size={12} /> Профиль
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
            <InfoBox label="Год создания" value="2024" />
            <InfoBox label="Материал" value={art.genre === 'Digital' ? 'Цифровое' : 'Холст, Масло'} />
            <InfoBox label="Размер" value="50 x 70 см" />
            <InfoBox label="Доставка" value="Самовывоз" />
          </div>

          <h3 style={{ color: 'white', marginBottom: '10px' }}>О работе</h3>
          <p style={{ color: '#aaa', lineHeight: '1.6', fontSize: '16px', marginBottom: '40px' }}>
            Это уникальная работа, созданная с душой. Она передает атмосферу современного города, сочетая в себе динамику и спокойствие.
          </p>

          <button style={btnStyle}>Купить работу</button>
        </div>
      </div>
    </div>
  );
};

const InfoBox = ({ label, value }) => (
  <div style={{ background: '#1a1a1a', padding: '12px', borderRadius: '12px', border: '1px solid #333' }}>
    <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>{label}</div>
    <div style={{ fontSize: '14px', color: '#eee', fontWeight: '500' }}>{value}</div>
  </div>
);

const tagStyle = { display: 'flex', alignItems: 'center', background: '#222', padding: '6px 14px', borderRadius: '20px', fontSize: '14px', color: '#ccc', border: '1px solid #333' };
const btnStyle = { width: '100%', padding: '20px', background: '#00ff88', color: 'black', border: 'none', borderRadius: '16px', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 5px 20px rgba(0,255,136,0.3)', transition: 'transform 0.2s' };

export default ProductView;