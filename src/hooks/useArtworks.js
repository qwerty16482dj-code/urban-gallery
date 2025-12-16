import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export const useArtworks = () => {
  const [artworks, setArtworks] = useState([]); // Всегда начинаем с пустого массива
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchArtworks() {
      try {
        const { data, error } = await supabase
          .from('artworks')
          .select('*');

        if (error) throw error;

        // Если data пришла null, ставим пустой массив
        setArtworks(data || []);
      } catch (err) {
        console.error('Ошибка Supabase:', err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchArtworks();
  }, []);

  return { artworks, loading, error };
};