# 🚀 CreatorOS — AI-Powered Content Generator

> Generate captions, hashtags, video titles, and a 7-day content calendar for **Instagram** or **YouTube** using **Google Gemini AI**.

![CreatorOS](https://img.shields.io/badge/Powered%20by-Gemini%20AI-7c3aed?style=for-the-badge)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/Frontend-React%20+%20TypeScript-61DAFB?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Styles-Tailwind%20CSS-06b6d4?style=for-the-badge&logo=tailwindcss)

---

## 📁 Project Structure

```
CreatorOS/
├── backend/               # Python FastAPI backend
│   ├── main.py            # App entry point
│   ├── routes/
│   │   └── content.py     # POST /api/generate endpoint
│   ├── services/
│   │   └── gemini_service.py  # Google Gemini API integration
│   ├── requirements.txt
│   └── .env               # Your API keys (not committed)
│
└── frontend/              # React + TypeScript + Tailwind frontend
    ├── src/
    │   ├── App.tsx          # App shell + state management
    │   ├── pages/
    │   │   ├── Home.tsx     # Input form page
    │   │   └── Dashboard.tsx # Results dashboard
    │   ├── components/
    │   │   ├── ContentCard.tsx
    │   │   └── CalendarView.tsx
    │   └── api/
    │       └── client.ts    # Axios API client + TypeScript types
    └── index.html
```

---

## ⚙️ Setup & Running

### 1. Get a Gemini API Key

Go to [Google AI Studio](https://aistudio.google.com/app/apikey) and create a free API key.

### 2. Backend Setup

```bash
cd CreatorOS/backend

# Copy env and add your key
cp .env.example .env
# Edit .env and set: GEMINI_API_KEY=your_key_here

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
# or: uvicorn main:app --reload
```

Backend runs at: **http://localhost:8000**
API docs at: **http://localhost:8000/docs**

### 3. Frontend Setup

```bash
cd CreatorOS/frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🎯 Features

| Feature | Description |
|---------|-------------|
| 📝 **5 Captions** | Platform-native captions with tone labels (inspirational, educational, etc.) |
| **# 15 Hashtags** | Split into High Reach, Medium Reach, and Niche-Specific groups |
| 🎬 **5 Titles** | Video/post titles with type labels and opening hooks |
| 📅 **7-Day Calendar** | Full week plan with content type, best post time, and hashtags per day |
| 💡 **Strategy Tip** | Expert pro tip tailored to your niche + platform combo |
| 📋 **Copy to Clipboard** | One-click copy for all content, hashtags, and individual items |

---

## 🔌 API Reference

### `POST /api/generate`

**Request:**
```json
{
  "niche": "fitness & wellness",
  "audience": "busy professionals aged 25-40",
  "platform": "Instagram"
}
```

**Response:**
```json
{
  "success": true,
  "niche": "fitness & wellness",
  "audience": "busy professionals aged 25-40",
  "platform": "Instagram",
  "data": {
    "captions": [...],
    "hashtags": { "high_reach": [...], "medium_reach": [...], "niche_specific": [...] },
    "titles": [...],
    "calendar": [...],
    "strategy_tip": "..."
  }
}
```

---

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS v4, Vite, Axios, Lucide Icons
- **Backend**: Python 3.10+, FastAPI, Uvicorn, Google Generative AI SDK
- **AI**: Google Gemini 1.5 Flash
