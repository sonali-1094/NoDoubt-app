# NoDoubt Posts App

A full-stack web application that fetches posts from JSONPlaceholder, stores them in MongoDB, and displays them with a real-time WebSocket search.

## 🚀 Live Demo

- **Frontend (Vercel):** `https://your-app.vercel.app`
- **Backend (Render):** `https://your-backend.onrender.com`

## 🏗️ Tech Stack

| Layer      | Technology            |
|------------|-----------------------|
| Frontend   | React.js (CRA)        |
| Backend    | Node.js + Express     |
| Database   | MongoDB Atlas         |
| WebSocket  | ws (native)           |
| External   | JSONPlaceholder API   |
| Deployment | Vercel + Render       |

## 📁 Folder Structure

```
nodoubt-app/
├── frontend/         # React app
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── PostCard.js
│       │   ├── PostModal.js
│       │   └── SearchBar.js
│       ├── App.js
│       └── index.js
├── backend/          # Node.js + Express
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── websocket.js
│   └── index.js
└── README.md
```

## ⚙️ Environment Variables

### Backend (`/backend/.env`)
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/nodoubt
PORT=5000
```

### Frontend (`/frontend/.env`)
```
REACT_APP_API_URL=https://your-backend.onrender.com
REACT_APP_WS_URL=wss://your-backend.onrender.com
```

## 🖥️ Running Locally

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/nodoubt-app.git
cd nodoubt-app
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# Fill in your MONGO_URI in .env
npm run dev
# Runs on http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Set REACT_APP_API_URL=http://localhost:5000
# Set REACT_APP_WS_URL=ws://localhost:5000
npm start
# Runs on http://localhost:3000
```

## 🌐 REST API Endpoints

| Method | Endpoint           | Description                    |
|--------|--------------------|--------------------------------|
| GET    | `/`                | Health check                   |
| GET    | `/api/posts`       | Get all posts                  |
| GET    | `/api/posts/:id`   | Get single post by externalId  |
| POST   | `/api/posts/fetch` | Re-fetch posts from JSONPlaceholder |

## 🔌 WebSocket API

Connect to the WebSocket server and send:
```json
{ "query": "search term" }
```
Receive:
```json
{ "query": "search term", "count": 5, "data": [...] }
```

## 🚢 Deployment

### Backend → Render (free tier)
1. Go to [render.com](https://render.com) → New Web Service
2. Connect your GitHub repo, set root to `backend`
3. Build command: `npm install` | Start: `node index.js`
4. Add env var: `MONGO_URI`

> ⚠️ Vercel serverless functions don't support persistent WebSockets, so the backend is deployed on Render.

### Frontend → Vercel
1. Go to [vercel.com](https://vercel.com) → New Project
2. Connect your GitHub repo, set root to `frontend`
3. Add env vars: `REACT_APP_API_URL` and `REACT_APP_WS_URL`
