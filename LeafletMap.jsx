import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix default marker icon display in Leaflet/React
const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Helper component that animates the camera to new coordinates
function FlyToLocation({ coords }) {
  const map = useMap();
  if (coords) {
    map.flyTo([coords.lat, coords.lon], 16, { duration: 1.5 });
  }
  return null;
}

export default function LeafletMap({ onLocationSelect }) {
  const [query, setQuery] = useState('');
  const [position, setPosition] = useState({ lat: 40.7829, lon: -73.9654 }); // Default: Central Park
  const [loading, setLoading] = useState(false);

  // Free global search using OpenStreetMap Nominatim (No API key needed)
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      if (data && data.length > 0) {
        const selected = {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon),
          name: data[0].display_name,
        };
        setPosition(selected);
        if (onLocationSelect) {
          onLocationSelect(selected);
        }
      } else {
        alert('Location not found. Please try a different city or landmark.');
      }
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* Floating Search Bar */}
      <form
        onSubmit={handleSearch}
        style={{
          position: 'absolute',
          top: 10,
          left: 10,
          right: 10,
          zIndex: 1000,
          display: 'flex',
          gap: '6px',
        }}
      >
        <input
          type="text"
          placeholder="Search any place or address..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            flex: 1,
            padding: '7px 10px',
            borderRadius: '6px',
            border: '1px solid #475569',
            background: 'rgba(15, 23, 42, 0.9)',
            color: 'white',
            fontSize: '12px',
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '7px 12px',
            borderRadius: '6px',
            border: 'none',
            background: '#2563eb',
            color: 'white',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '12px',
          }}
        >
          {loading ? '...' : 'Search'}
        </button>
      </form>

      {/* Free Interactive OpenStreetMap Tile Layer */}
      <MapContainer
        center={[position.lat, position.lon]}
        zoom={15}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[position.lat, position.lon]} icon={markerIcon} />
        <FlyToLocation coords={position} />
      </MapContainer>
    </div>
  );
}