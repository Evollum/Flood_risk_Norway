# Flood Risk Norway - Quick Setup Guide

## 🎯 What You Have

You now have a complete, production-ready project structure for **Flood Risk Norway**!

### ✅ What's Included

**Backend (Python/FastAPI)**
- Weather data integration (MET Norway - free, no API key)
- Water level integration (NVE data)
- Risk calculation algorithm
- 6 predefined Norwegian cities with coordinates
- RESTful API with CORS enabled

**Frontend (React/TypeScript)**
- Interactive Leaflet map of Norway
- Color-coded risk indicators (🟢🟡🔴)
- Click markers to see detailed risk information
- Auto-refresh every 5 minutes
- Mobile responsive design
- Fallback to mock data if backend is unavailable

---

## ⚡ Quick Start (< 10 minutes)

### Terminal 1: Start Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

✅ Backend ready at `http://localhost:8000`

**Test it:**
```bash
curl http://localhost:8000/risk?city=oslo
```

### Terminal 2: Start Frontend

```bash
cd frontend
npm install
npm start
```

✅ Open browser at `http://localhost:3000`

**You should see:**
- Map of Norway
- 6 city markers with risk colors
- Click any marker to see details

---

## 🔍 Project Structure Explained

```
backend/
  ├── app.py              ← Main API (run this)
  ├── requirements.txt    ← Python packages
  └── services/
      ├── weather.py      ← MET API integration
      ├── nve.py          ← Water level data
      └── risk_model.py   ← Risk calculation

frontend/
  ├── package.json
  ├── public/
  │   └── index.html      ← HTML template
  └── src/
      ├── App.tsx         ← Main component (run this)
      ├── index.tsx
      └── components/
          └── Map.tsx     ← Leaflet map
```

---

## 🌐 API Endpoints

| Endpoint | Purpose | Example |
|----------|---------|---------|
| `GET /` | API info | `http://localhost:8000/` |
| `GET /cities` | List available cities | `http://localhost:8000/cities` |
| `GET /risk?city=oslo` | Risk for city | `http://localhost:8000/risk?city=oslo` |
| `GET /risk?lat=59.91&lon=10.75` | Risk by coordinates | `http://localhost:8000/risk?lat=59.91&lon=10.75` |
| `GET /risk/all` | Risk for all cities | `http://localhost:8000/risk/all` |
| `GET /health` | Health check | `http://localhost:8000/health` |

---

## 🧪 Test It Right Now

Backend running? Try this in your terminal:

```bash
curl http://localhost:8000/risk/all | python -m json.tool
```

You should see something like:
```json
{
  "locations": [
    {
      "city": "Oslo",
      "lat": 59.9139,
      "lon": 10.7522,
      "risk_level": "LOW",
      "risk_emoji": "🟢",
      "risk_score": 0.25,
      ...
    },
    ...
  ]
}
```

---

## 📊 How Risk is Calculated

The algorithm considers:

1. **Precipitation** (how much rain)
   - > 50mm = 0.4 points
   - > 30mm = 0.3 points
   - etc.

2. **Water Level** (how high is the river)
   - > 2.5m above normal = 0.35 points
   - > 1.5m above normal = 0.25 points

3. **Temperature** (snowmelt risk)
   - Warm + high water = 0.15 points

**Final score:**
- 🟢 LOW: < 0.4
- 🟡 MEDIUM: 0.4 - 0.7
- 🔴 HIGH: > 0.7

---

## 🎨 What the Frontend Shows

- **Colored markers** on map (🟢🟡🔴)
- **Click any marker** → popup with:
  - Risk level & score
  - Current temperature
  - Precipitation amount
  - Water level
- **Circles around markers** → bigger = higher risk
- **Legend** in top-right corner
- **Refresh button** to get latest data

---

## 🚀 Next Steps (Optional)

### Want real data instead of mock?
The code already tries to fetch from MET and NVE APIs first. If they fail, it uses mock data.

To **monitor what data is being used**, check backend console output.

### Want to customize?
- **Add more cities**: Edit `backend/services/weather.py` (CITIES dict)
- **Tweak risk calculation**: Edit `backend/services/risk_model.py`
- **Change colors**: Edit `frontend/src/components/Map.tsx` (getRiskColor function)

### Want to deploy?
See main README.md for Docker and cloud deployment instructions.

---

## ⚠️ Troubleshooting

### Frontend says "Failed to fetch risk data"
- Make sure backend is running on port 8000
- Check browser console for errors
- Frontend has fallback mock data anyway!

### Backend won't start
```bash
# Check Python version
python --version  # Should be 3.8+

# Check if port 8000 is in use
lsof -i :8000  # Or check in Task Manager on Windows
```

### Map shows blank
- This is OK! Leaflet loads tiles from OpenStreetMap
- Requires internet connection
- Will work offline with mock tiles if cached

---

## 📚 Key Files to Understand

1. **`backend/app.py`** - The entire API logic (well-commented)
2. **`frontend/src/App.tsx`** - Main frontend logic
3. **`frontend/src/components/Map.tsx`** - Map rendering
4. **`backend/services/risk_model.py`** - Risk calculation

Everything is written to be beginner-friendly with comments!

---

## ✨ Why This Project is Great for CV

✅ Shows full-stack understanding (backend + frontend)
✅ Real API integration (MET Norway, NVE)
✅ React + TypeScript (modern tech)
✅ FastAPI (increasingly popular)
✅ Deployed-ready (Docker config included)
✅ Solves a real problem (flood forecasting)

---

## 🎓 What You'll Learn

- REST API design with FastAPI
- React component patterns
- Integration with public APIs
- CORS and cross-origin requests
- Map visualization with Leaflet
- Risk modeling algorithms
- Full-stack deployment concepts

---

## 💡 Fun Ideas to Add

- **24-hour forecast** → GET `/forecast?city=oslo`
- **SMS alerts** → When risk goes HIGH
- **Historical data** → Compare to past floods
- **ML predictions** → Use scikit-learn
- **Mobile app** → React Native

---

**You're all set! Open two terminals and start both services. Have fun! 🚀**
