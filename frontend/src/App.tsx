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
        temperature: 12,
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
        temperature: 11,
      },
      {
        city: 'Bergen',
        lat: 60.3913,
        lon: 5.3221,
        risk_level: 'MEDIUM',
        risk_emoji: '🟡',
        risk_score: 0.45,
        precipitation: 25,
        water_level: 2.5,
        temperature: 10,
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
        temperature: 13,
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
        temperature: 5,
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
        temperature: 8,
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
        <Map locations={locations} />
      )}

      <footer className="app-footer">
        <p>Data sources: MET Norway • NVE • OpenStreetMap</p>
      </footer>
    </div>
  );
}

export default App;
