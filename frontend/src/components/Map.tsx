import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import './Map.css';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const Map = ({ locations, onSelectLocation }) => {
  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'HIGH':
        return '#FF4444';
      case 'MEDIUM':
        return '#FFAA00';
      case 'LOW':
        return '#44BB44';
      default:
        return '#0000FF';
    }
  };

  const getMarkerIcon = (riskLevel) => {
    const color = getRiskColor(riskLevel);
    return L.divIcon({
      className: `custom-marker risk-${riskLevel.toLowerCase()}`,
      html: `<div style="background-color: ${color}; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; cursor: pointer; font-size: 20px; font-weight: bold;">
        ${riskLevel === 'HIGH' ? '🔴' : riskLevel === 'MEDIUM' ? '🟡' : '🟢'}
      </div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20],
    });
  };

  return (
    <MapContainer
      center={[60.472024, 8.468946]} // Center of Norway
      zoom={6}
      style={{ height: '100vh', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {locations.map((location, idx) => (
        <div key={idx}>
          <Marker
            position={[location.lat, location.lon]}
            icon={getMarkerIcon(location.risk_level)}
            eventHandlers={{
              click: () => onSelectLocation(location)
            }}
          >
            <Popup className="risk-popup">
              <div className="popup-content">
                <h3>{location.city}</h3>
                <div className="risk-info">
                  <p><strong>Risk Level:</strong> {location.risk_emoji} {location.risk_level}</p>
                  <p><strong>Risk Score:</strong> {(location.risk_score * 100).toFixed(0)}%</p>
                  <p><strong>Temperature:</strong> {location.temperature}°C</p>
                  <p><strong>Precipitation:</strong> {location.precipitation} mm</p>
                  <p><strong>Water Level:</strong> {location.water_level.toFixed(1)} m</p>
                  <hr />
                  <p style={{ fontSize: '12px', marginTop: '8px' }}>
                    <em>Click on map marker to see full details →</em>
                  </p>
                </div>
              </div>
            </Popup>
          </Marker>
          
          {/* Add a circle to show risk radius */}
          <Circle
            center={[location.lat, location.lon]}
            radius={location.risk_score * 50000} // Radius increases with risk
            color={getRiskColor(location.risk_level)}
            fillOpacity={0.1}
            weight={2}
          />
        </div>
      ))}
    </MapContainer>
  );
};

export default Map;
