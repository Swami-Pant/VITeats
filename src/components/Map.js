import React from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';

const center = { lat: 12.9698, lng: 79.1559 };

function Map({ restaurants, selected, setSelected }) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyC1M8NQMNf2NCfmjGWygtgmcMfEsNMaMlg'
  });

  if (!isLoaded) return <div>Loading map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={{ width: '100%', height: '100%' }}
      center={center}
      zoom={15}
    >
      {restaurants.map(r => (
        <Marker
          key={r.id}
          position={{ lat: r.lat, lng: r.lng }}
          onClick={() => setSelected(r)}
        />
      ))}

      {selected && (
        <InfoWindow
          position={{ lat: selected.lat, lng: selected.lng }}
          onCloseClick={() => setSelected(null)}
        >
          <div>
            <h3>{selected.name}</h3>
            <p>{selected.cuisine}</p>
            <p>{selected.priceRange}</p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export default Map;