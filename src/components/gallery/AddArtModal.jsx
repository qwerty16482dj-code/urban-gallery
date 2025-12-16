import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';

const AddArtModal = ({ location, onClose, onUploadComplete }) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [genre, setGenre] = useState('Painting'); // <-- 1. Новое состояние для жанра
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !title || !price) return alert('Заполните все поля!');

    setUploading(true);

    try {
      // 1. Загружаем картинку в Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('art-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2. Получаем публичную ссылку
      const { data: { publicUrl } } = supabase.storage
        .from('art-images')
        .getPublicUrl(filePath);

      // 3. Создаем запись в таблице artworks
      const { error: dbError } = await supabase
        .from('artworks')
        .insert([{
          title,
          price: Number(price),
          image_url: publicUrl,
          lat: location.lat,
          lng: location.lng,
          genre: genre // <-- 2. Сохраняем выбранный жанр в базу
        }]);

      if (dbError) throw dbError;

      alert('Арт добавлен!');
      onUploadComplete(); // Обновляем карту
      onClose();

    } catch (error) {
      console.error('Ошибка:', error);
      alert('Ошибка загрузки: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 3000,
      background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center'
    }}>
      <div style={{
        background: '#1a1a1a', padding: '30px', borderRadius: '16px',
        width: '350px', border: '1px solid #333', color: 'white'
      }}>
        <h2 style={{ marginTop: 0 }}> Добавить Арт</h2>
        <p style={{ color: '#888', fontSize: '14px', marginBottom: '20px' }}>
          Координаты: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
        </p>

        <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {/* Название */}
          <input 
            type="text" placeholder="Название (например: Night Vibes)" 
            value={title} onChange={e => setTitle(e.target.value)}
            style={inputStyle}
          />
          
          {/* Ряд: Цена и Жанр */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="number" 
              placeholder="Цена (₴)" 
              value={price} onChange={e => setPrice(e.target.value)}
              style={{ ...inputStyle, flex: 1 }}
            />
            
            {/* <-- 3. Выбор жанра */}
            <select 
              value={genre} 
              onChange={e => setGenre(e.target.value)}
              style={{ ...inputStyle, flex: 1, cursor: 'pointer' }}
            >
              <option value="Painting">Живопись</option>
              <option value="Digital">Digital</option>
              <option value="Photo">Фото</option>
              <option value="Sculpture">Скульптура</option>
              <option value="Ceramics">Керамика</option>
            </select>
          </div>

          {/* Файл */}
          <input 
            type="file" accept="image/*"
            onChange={e => setFile(e.target.files[0])}
            style={{ color: '#ccc' }}
          />
          
          {/* Кнопки */}
          <button 
            type="submit" disabled={uploading}
            style={{
              padding: '12px', background: uploading ? '#555' : '#00ff88',
              color: 'black', border: 'none', borderRadius: '8px',
              fontWeight: 'bold', cursor: 'pointer', marginTop: '10px'
            }}
          >
            {uploading ? 'Загрузка...' : 'Опубликовать'}
          </button>
          
          <button 
            type="button" onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer' }}
          >
            Отмена
          </button>
        </form>
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '10px', background: '#333', border: '1px solid #555',
  borderRadius: '6px', color: 'white', outline: 'none'
};

export default AddArtModal;