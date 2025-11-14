'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Leaflet to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Polyline = dynamic(
  () => import('react-leaflet').then((mod) => mod.Polyline),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

// Component to handle map bounds - must be inside MapContainer
const MapBounds: React.FC<{ coordinates: [number, number][] }> = ({ coordinates }) => {
  const [MapHook, setMapHook] = React.useState<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    // Dynamically import useMap
    import('react-leaflet').then((mod) => {
      const useMap = mod.useMap;
      
      const BoundsComponent = () => {
        const map = useMap();
        
        useEffect(() => {
          if (map && coordinates.length > 0) {
            import('leaflet').then((L) => {
              const bounds = coordinates.map(coord => [coord[0], coord[1]] as [number, number]);
              const latLngBounds = L.latLngBounds(bounds);
              map.fitBounds(latLngBounds, { padding: [50, 50] });
            });
          }
        }, [map, coordinates]);
        
        return null;
      };
      
      setMapHook(() => BoundsComponent);
    });
  }, [coordinates]);

  if (!MapHook) return null;
  return <MapHook />;
};

interface TourMapProps {
  coordinates: [number, number][];
  tourTitle: string;
}

export const TourMap: React.FC<TourMapProps> = ({ coordinates, tourTitle }) => {
  if (coordinates.length === 0) return null;

  // Convert coordinates to Leaflet format [lat, lng]
  const leafletCoordinates = coordinates.map(coord => [coord[0], coord[1]] as [number, number]);

  return (
    <div className="tour-map-wrapper">
      <h2
        className="tour-map-title text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-serif font-bold text-[var(--primary-black)] mb-8 md:mb-10 lg:mb-12"
        style={{ fontFamily: 'var(--font-serif)', lineHeight: 'var(--leading-tight)' }}
      >
        Tour Route
      </h2>
      <div className="tour-map-container relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border border-gray-200">
        <MapContainer
          center={leafletCoordinates[0]}
          zoom={8}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={false}
          className="tour-map-leaflet"
        >
          <MapBounds coordinates={coordinates} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Polyline
            positions={leafletCoordinates}
            pathOptions={{
              color: '#C15A00',
              weight: 4,
              opacity: 0.8,
            }}
          />
          {leafletCoordinates.map((coord, index) => (
            <Marker key={index} position={coord}>
              <Popup>
                <div
                  style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)' }}
                >
                  <strong>Stop {index + 1}</strong>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};
