import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Map from './components/Map';
import './App.css';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const fetchRiskData = async () => {
    try {
      setRefreshing(true);
      const response = await axios.get(`${API_BASE_URL}/risk/all`);
      setLocations(response.data.locations);
      setError(null);
    } catch (err) {
      console.error('Error fetching risk data:', err);
      setError('Failed to fetch risk data. Make sure the backend is running on http://localhost:8000');
      // Use mock data for demonstration
      setLocations(getMockData());
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRiskData();
    // Refresh every 5 minutes
    const interval = setInterval(fetchRiskData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getMockData = () => {
    return [
      {
        city: 'Oslo',
        lat: 59.9139,
        lon: 10.7522,
        risk_level: 'LOW',
        risk_emoji: '🟢',
        risk_score: 0.25,
        precipitation: 3,
        water_level: 2.8,
        normal_level: 2.5,
        temperature: 12,
        humidity: 65,
        wind_speed: 8,
        river: 'Akers River',
        factors: ['Light rain: 3mm', 'Normal water level'],
        recommendation: '✅ Normal conditions',
        trend: 'stable',
      },
      {
        city: 'Trondheim',
        lat: 63.4305,
        lon: 10.3951,
        risk_level: 'MEDIUM',
        risk_emoji: '🟡',
        risk_score: 0.55,
        precipitation: 18,
        water_level: 3.8,
        normal_level: 3.0,
        temperature: 11,
        humidity: 72,
        wind_speed: 12,
        river: 'Nidelva',
        factors: ['Moderate rain: 18mm', 'Elevated water level: 0.8m above normal'],
        recommendation: '⚡ Stay alert and monitor weather',
        trend: 'rising',
      },
      {
        city: 'Bergen',
        lat: 60.3913,
        lon: 5.3221,
        risk_level: 'MEDIUM',
        risk_emoji: '🟡',
        risk_score: 0.45,
        precipitation: 25,
        water_level: 2.7,
        normal_level: 2.2,
        temperature: 10,
        humidity: 78,
        wind_speed: 15,
        river: 'Nordåsvannet',
        factors: ['Heavy rain: 25mm', 'Elevated water level: 0.5m above normal'],
        recommendation: '⚡ Monitor local conditions',
        trend: 'increasing',
      },
      {
        city: 'Stavanger',
        lat: 58.9701,
        lon: 5.7331,
        risk_level: 'LOW',
        risk_emoji: '🟢',
        risk_score: 0.2,
        precipitation: 2,
        water_level: 2.9,
        normal_level: 2.8,
        temperature: 13,
        humidity: 60,
        wind_speed: 6,
        river: 'Storåi',
        factors: ['Minimal rain: 2mm', 'Near normal water level'],
        recommendation: '✅ Safe conditions',
        trend: 'stable',
      },
      {
        city: 'Tromsø',
        lat: 69.6492,
        lon: 18.9553,
        risk_level: 'LOW',
        risk_emoji: '🟢',
        risk_score: 0.15,
        precipitation: 1,
        water_level: 2.0,
        normal_level: 2.0,
        temperature: 5,
        humidity: 55,
        wind_speed: 4,
        river: 'Astafjord',
        factors: ['Almost no rain: 1mm', 'Normal water level'],
        recommendation: '✅ All safe',
        trend: 'stable',
      },
      {
        city: 'Lillehammer',
        lat: 61.1239,
        lon: 10.4662,
        risk_level: 'HIGH',
        risk_emoji: '🔴',
        risk_score: 0.75,
        precipitation: 40,
        water_level: 5.2,
        normal_level: 3.5,
        temperature: 8,
        humidity: 82,
        wind_speed: 18,
        river: 'Lågen',
        factors: ['Very heavy rain: 40mm', 'Critical water level: 1.7m above normal', 'Snowmelt risk'],
        recommendation: '⚠️ HIGH RISK - Avoid low-lying areas near river',
        trend: 'critical',
      },
    ];
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🌊 Flood Risk Norway</h1>
          <p>Real-time flood risk estimation based on weather and hydrological data</p>
        </div>
        <button 
          className="refresh-btn" 
          onClick={fetchRiskData}
          disabled={refreshing}
        >
          {refreshing ? '⟳ Updating...' : '⟳ Refresh'}
        </button>
      </header>

      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}

      <div className="legend">
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#44BB44' }}></span>
          <span>Low Risk</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#FFAA00' }}></span>
          <span>Medium Risk</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#FF4444' }}></span>
          <span>High Risk</span>
        </div>
      </div>

      {loading ? (
        <div className="loading">
          <p>Loading flood risk data...</p>
        </div>
      ) : (
        <div className="app-container">
          <Map locations={locations} onSelectLocation={setSelectedLocation} />
          
          {/* Info Panel */}
          <div className={`info-panel ${selectedLocation ? 'visible' : ''}`}>
            {selectedLocation && (
              <div className="info-content">
                <button 
                  className="close-btn"
                  onClick={() => setSelectedLocation(null)}
                >
                  ✕
                </button>
                
                <h2>{selectedLocation.city}</h2>
                
                <div className={`risk-badge risk-${selectedLocation.risk_level.toLowerCase()}`}>
                  {selectedLocation.risk_emoji} {selectedLocation.risk_level}
                </div>
                
                <div className="risk-score-bar">
                  <div 
                    className="risk-score-fill"
                    style={{
                      width: `${selectedLocation.risk_score * 100}%`,
                      backgroundColor: 
                        selectedLocation.risk_score > 0.7 ? '#FF4444' :
                        selectedLocation.risk_score > 0.4 ? '#FFAA00' : '#44BB44'
                    }}
                  ></div>
                </div>
                <p className="risk-score-text">Risk Score: {(selectedLocation.risk_score * 100).toFixed(0)}%</p>
                
                <div className="info-section">
                  <h3>📍 Weather</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Temperature</label>
                      <value>{selectedLocation.temperature}°C</value>
                    </div>
                    <div className="info-item">
                      <label>Precipitation</label>
                      <value>{selectedLocation.precipitation}mm</value>
                    </div>
                    <div className="info-item">
                      <label>Humidity</label>
                      <value>{selectedLocation.humidity}%</value>
                    </div>
                    <div className="info-item">
                      <label>Wind Speed</label>
                      <value>{selectedLocation.wind_speed}m/s</value>
                    </div>
                  </div>
                </div>
                
                <div className="info-section">
                  <h3>💧 Water Level</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>River</label>
                      <value>{selectedLocation.river}</value>
                    </div>
                    <div className="info-item">
                      <label>Current Level</label>
                      <value>{selectedLocation.water_level}m</value>
                    </div>
                    <div className="info-item">
                      <label>Normal Level</label>
                      <value>{selectedLocation.normal_level}m</value>
                    </div>
                    <div className="info-item">
                      <label>Difference</label>
                      <value className={selectedLocation.water_level > selectedLocation.normal_level ? 'warning' : ''}>
                        {(selectedLocation.water_level - selectedLocation.normal_level).toFixed(1)}m
                      </value>
                    </div>
                  </div>
                </div>
                
                <div className="info-section">
                  <h3>⚠️ Risk Factors</h3>
                  <ul className="factors-list">
                    {selectedLocation.factors?.map((factor, idx) => (
                      <li key={idx}>{factor}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="recommendation">
                  {selectedLocation.recommendation}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="app-footer">
        <p>Data sources: MET Norway • NVE • OpenStreetMap</p>
      </footer>
    </div>
  );
}

export default App;
