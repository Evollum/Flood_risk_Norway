# 🌊 Flood Risk Norway

Real-time flood risk estimation for Norwegian cities using weather and hydrological data.

## 🎯 Project Overview

This project combines:
- **Real-time weather data** (MET Norway API)
- **Hydrological monitoring** (NVE water levels)
- **Risk calculation algorithm** (precipitation + water level + temperature)
- **Interactive map** (React + Leaflet)

**Result**: A web app that shows flood risk across Norway with a simple risk score (Low/Medium/High).

### 📍 Supported Locations
- Oslo
- Trondheim
- Bergen
- Stavanger
- Tromsø
- Lillehammer

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### 1. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs on `http://localhost:8000`

**API Endpoints:**
- `GET /` - API info
- `GET /risk?city=oslo` - Get risk for a city
- `GET /risk?lat=59.9139&lon=10.7522` - Get risk by coordinates
- `GET /risk/all` - Get risk for all cities
- `GET /cities` - List available cities
- `GET /health` - Health check

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`

---

## 📊 Risk Model

The risk score (0-1) is calculated based on:

### Precipitation (0-0.4 points)
- \> 50mm → 0.4
- \> 30mm → 0.3
- \> 15mm → 0.15
- \> 5mm → 0.05

### Water Level (0-0.35 points)
- \> 2.5m above normal → 0.35
- \> 1.5m above normal → 0.25
- \> 0.5m above normal → 0.1

### Temperature & Snowmelt (0-0.25 points)
- Warm + elevated water → 0.15
- Heavy snow accumulation → 0.1

**Risk Levels:**
- 🟢 **LOW**: Score < 0.4
- 🟡 **MEDIUM**: Score 0.4 - 0.7
- 🔴 **HIGH**: Score > 0.7

---

## 🗂️ Project Structure

```
flood-risk-norway/
│
├── backend/
│   ├── app.py                 # FastAPI main application
│   ├── requirements.txt       # Python dependencies
│   └── services/
│       ├── weather.py         # MET Norway API integration
│       ├── nve.py            # NVE water level data
│       └── risk_model.py      # Risk calculation logic
│
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.tsx            # Main app component
│       ├── App.css            # Styling
│       ├── index.tsx          # Entry point
│       └── components/
│           ├── Map.tsx        # Leaflet map component
│           └── Map.css
│
├── README.md                  # This file
└── docker-compose.yml         # Docker setup (optional)
```

---

## 🔌 API Integration

### MET Norway Weather API
- **Endpoint**: `https://api.met.no/weatherapi/locationforecast/2.0/compact`
- **No API key required**
- **Provides**: Temperature, precipitation, wind, humidity

### NVE Water Level Data
- **Public data from**: Norwegian Water Resources and Energy Directorate
- **Provides**: River levels, flood thresholds
- **Note**: Using mock data in starter code (can integrate real API)

---

## 🎨 Features

✅ **Interactive Map**
- Click markers to see risk details
- Color-coded risk indicators (🟢🟡🔴)
- Risk severity circles

✅ **Real-time Data**
- Current weather from MET
- Water levels from NVE
- Risk recalculation every 5 minutes

✅ **Mobile Responsive**
- Works on desktop and tablet

---

## 💾 Technologies

| Layer | Technology |
|-------|-----------|
| **Backend** | FastAPI, Python 3.8+ |
| **Frontend** | React 18, TypeScript |
| **Map** | Leaflet |
| **HTTP Client** | Axios |
| **Styling** | CSS3 |
| **Data** | MET Norway API, NVE |

---

## 🧠 Example Response

```json
{
  "location": "Trondheim",
  "lat": 63.4305,
  "lon": 10.3951,
  "temperature": 11.2,
  "precipitation": 18.5,
  "water_level": 3.8,
  "normal_level": 3.0,
  "risk_level": "MEDIUM",
  "risk_score": 0.55,
  "risk_emoji": "🟡",
  "factors": [
    "Moderate rain: 18.5mm",
    "Elevated water level: 0.8m above normal"
  ],
  "recommendation": "⚡ Moderate flood risk. Stay alert and monitor weather updates."
}
```

---

## 🚢 Deployment (Optional)

### Using Docker

```bash
docker-compose up
```

### Deploy Frontend (Vercel)
1. Push to GitHub
2. Connect to Vercel
3. Set environment variable: `REACT_APP_API_URL=https://your-backend.com`

### Deploy Backend (Render)
1. Push to GitHub
2. Create new Web Service on Render
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn app:app --host 0.0.0.0`

---

## 📈 Next Steps (Optional Enhancements)

- [ ] Add 24-hour risk forecast
- [ ] Implement real NVE API integration
- [ ] Add SMS/email flood alerts
- [ ] Create heatmap visualization
- [ ] Add historical flood data analysis
- [ ] Mobile app with push notifications
- [ ] ML model for improved predictions

---

## 📝 Learning Outcomes

By building this project, you'll learn:

✅ **Backend Development**
- RESTful API design with FastAPI
- Integration with external APIs
- Error handling and logging

✅ **Frontend Development**
- React hooks and state management
- Component-based architecture
- Map library integration

✅ **Data Integration**
- Working with real-world public APIs
- Data transformation and processing
- CORS and cross-origin requests

✅ **Deployment**
- Docker containerization
- Cloud deployment basics
- Environment configuration

---

## ⚠️ Important Notes

- **Data Accuracy**: This is a simplified model. Real flood forecasting requires sophisticated meteorological models.
- **Legal**: Use for educational purposes. Always follow official flood warnings from authorities.
- **API Rate Limits**: MET and NVE APIs have rate limits. Implement caching in production.

---

## 📚 Resources

- [MET Norway API Docs](https://www.met.no/en/about-us/access-to-data/api)
- [NVE Flood Information](https://www.nve.no/english/natural-hazards/flood-alerts/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Leaflet Documentation](https://leafletjs.com/)

---

## 📄 License

MIT License - feel free to use and modify!

---

## 🤝 Contributing

Contributions welcome! Please open an issue or PR.

---

**Made with ❤️ for learning and disaster preparedness**