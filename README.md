# 🚆 Rail Sahayak — Dynamic Train ETA Forecasting & Railway Operations

> **Smart India Hackathon (SIH 2024 / SIH26028)**  
> **Problem Statement:** Dynamic Forecast of Expected Time of Arrival (ETA) for Coaching Trains  
> **Tagline:** *"Smarter Railways. Predictable Journeys."*

---

## 🌟 Overview

**Rail Sahayak** is an enterprise-grade railway operations command platform and AI-powered dynamic ETA forecasting system designed for Indian Railways. Instead of relying on rigid timetable schedules or static distance estimates, Rail Sahayak continuously predicts downstream arrival times using live train telemetry, section congestion, historical delay patterns, weather severity, and machine learning models (Random Forest / Gradient Boosted Trees).

---

## 🚀 Key Features

* **Interactive National Telemetry Map:** Real-time Indian Railways corridors with custom SVG train markers, pulsing live beacons, station waypoints, and color-coded delay states (Green = On Time, Yellow = Minor Delay, Red = Major Delay).
* **Live Dynamic ETA Countdown:** Continuously adjusted arrival times with transparent **AI Confidence Scores (%)** and scheduled vs. predicted diffs.
* **⚡ Interactive Disruption Simulator:** Allows controllers and hackathon evaluators to inject real-world incidents (*Signal Failure*, *Track Maintenance*, *Yard Congestion*, *Extreme Weather*) and watch downstream ETAs recalculate across stations in real time!
* **Explainable AI (XAI):** "Why Did The ETA Change?" breakdown displaying SHAP-style weights for current delay, headway, driver slack, and weather.
* **Railway Operations Control Center:** Live dispatch table with filtering, search, speed telemetry, and instant anomaly overrides.
* **Role-Based Portals:** Instant persona switching between **Passenger**, **Operator**, and **Admin** (Chief Controller).
* **Predictive Analytics:** 24-hour on-time punctuality area curves, route delay comparisons, and delay classification donuts.

---

## 🛠️ Tech Stack

* **Frontend:** React 19 + Vite
* **Styling:** TailwindCSS + Custom Glassmorphism & Railway Operations Dark Theme
* **Maps:** Leaflet + React-Leaflet
* **Charts:** Recharts (Area charts, Bar charts, Donut charts)
* **Icons & Animation:** Lucide React + Framer Motion
* **Networking & Fallback:** Axios + Socket.IO Client with automatic simulated real-time event engine

---

## 💻 Local Development

```bash
# 1. Clone the repository
git clone https://github.com/deepurao27/rail-sahayak.git
cd rail-sahayak

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Visit `http://localhost:5173/` in your browser.

---

## 🚀 One-Click Deployment

### Option A: Deploy to Vercel (Recommended)

1. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
2. Select your GitHub repository: `deepurao27/rail-sahayak`.
3. Framework Preset: **Vite** (detected automatically).
4. Click **Deploy**.
   *(SPA route rewrites are pre-configured in `vercel.json`)*

### Option B: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and click **"Import from Git"**.
2. Select `deepurao27/rail-sahayak`.
3. Build command: `npm run build` | Publish directory: `dist`.
4. Click **Deploy Site**.
   *(Redirects are pre-configured in `public/_redirects`)*

---

## 👥 Authors & Team

Built for **Smart India Hackathon (SIH26028)**.
