import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- ИКОНКИ ---
const createCustomIcon = (imageUrl) => {
  return L.divIcon({
    className: 'custom-pin-marker', 
    html: `<div style="--bg-image: url('${imageUrl}')"></div>`, 
    iconSize: [52, 52],
    iconAnchor: [26, 26],
    popupAnchor: [0, -30]
  });
};

const createClusterCustomIcon = (cluster) => {
  return L.divIcon({
    html: `<span class="marker-cluster-custom">${cluster.getChildCount()}</span>`,
    className: 'custom-cluster-icon',
    iconSize: L.point(40, 40, true),
  });
};

// --- ЛОГИКА ОБНОВЛЕНИЯ КАРТЫ ---
const MapUpdater = ({ artworks, setVisibleArtworks, selectedArt, onMapMove, userLocation }) => {
  const map = useMap();

  // 1. Геолокация (летим при старте)
  useEffect(() => {
    if (userLocation) {
      map.flyTo([userLocation.lat, userLocation.lng], 15, { duration: 1.5 });
    }
  }, [userLocation, map]);

  // 2. ✨ УМНЫЙ ПОЛЕТ К МАРКЕРУ (Сдвиг центра)
  useEffect(() => {
    if (selectedArt) {
      // Стандартный зум
      const zoom = 16;
      
      // Сначала центрируемся на точке
      // Но нам нужно сдвинуть карту ВНИЗ, чтобы пин оказался ВВЕРХУ (над карточкой товара)
      
      // Берем координаты точки в пикселях
      const targetPoint = map.project([selectedArt.lat, selectedArt.lng], zoom);
      
      // Сдвигаем "виртуальный центр" вниз на 150 пикселей
      // Это заставит камеру смотреть "ниже" пина, тем самым пин визуально поднимется вверх
      const offset = 150; 
      const newTargetPoint = L.point(targetPoint.x, targetPoint.y + offset);
      
      // Превращаем обратно в координаты
      const newCenter = map.unproject(newTargetPoint, zoom);

      map.flyTo(newCenter, zoom, { duration: 1.2, easeLinearity: 0.5 });
    }
  }, [selectedArt, map]);

  useMapEvents({
    move: () => {
      const center = map.getCenter();
      if (onMapMove) onMapMove({ lat: center.lat, lng: center.lng });
    },
    moveend: () => {
      const bounds = map.getBounds();
      const visible = artworks.filter(art => 
        art.lat && art.lng && bounds.contains([art.lat, art.lng])
      );
      setVisibleArtworks(visible);
    }
  });

  return null;
};

// --- ОСНОВНОЙ КОМПОНЕНТ ---
const MapView = ({ artworks, setVisibleArtworks, selectedArt, onMarkerClick, onMapMove, userLocation }) => {
  const defaultCenter = [50.4501, 30.5234]; // Киев как запасной вариант

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', background: '#121212' }}>
      <MapContainer 
        center={defaultCenter} 
        zoom={13} 
        style={{ width: '100%', height: '100%' }} 
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; CARTO'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <MarkerClusterGroup chunkedLoading iconCreateFunction={createClusterCustomIcon}>
          {artworks.map((art) => {
            if (!art.lat || !art.lng) return null;
            return (
              <Marker 
                key={art.id} 
                position={[art.lat, art.lng]} 
                icon={createCustomIcon(art.image_url)}
                eventHandlers={{
                  click: () => { if (onMarkerClick) onMarkerClick(art); }
                }}
              />
            );
          })}
        </MarkerClusterGroup>

        {/* Передаем userLocation внутрь */}
        <MapUpdater 
          artworks={artworks} 
          setVisibleArtworks={setVisibleArtworks} 
          selectedArt={selectedArt} 
          onMapMove={onMapMove}
          userLocation={userLocation}
        />
      </MapContainer>
    </div>
  );
};

export default MapView;