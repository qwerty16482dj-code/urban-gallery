import { useState, useEffect } from 'react';

export const useGeoLocation = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert('Ваш браузер не поддерживает геолокацию 😞');
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Успех!
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          timestamp: Date.now() // Чтобы React видел обновление, даже если координаты те же
        });
        setLoading(false);
      },
      (err) => {
        // Ошибка!
        console.error("Ошибка GPS:", err);
        let errorMsg = 'Неизвестная ошибка геолокации';
        
        if (err.code === 1) errorMsg = 'Вы запретили доступ к геолокации. Разрешите её в настройках браузера (значок замка в строке адреса).';
        if (err.code === 2) errorMsg = 'Не удалось определить местоположение (проблема сети или GPS).';
        if (err.code === 3) errorMsg = 'Время ожидания геолокации истекло.';

        setError(errorMsg);
        alert(errorMsg); // <--- ВЫВОДИМ ОШИБКУ НА ЭКРАН
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // Пробуем получить локацию один раз при старте (тихо, без alert)
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => setLocation({ lat: p.coords.latitude, lng: p.coords.longitude }),
        (e) => console.log('Авто-геолокация не сработала (это норм):', e.message)
      );
    }
  }, []);

  return { location, error, loading, getLocation };
};