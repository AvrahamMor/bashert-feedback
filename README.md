# Bashert Feedback — Customer Feedback & Analytics Platform

Full-stack customer experience, QR rating, and management analytics platform built for **Bashert** restaurant.

## Features

- **Mobile-First QR Rating Flow**: Customers scan a table QR code and select a 1–5 star rating.
  - **4–5 Stars**: Automatically redirects happy customers to Google Reviews.
  - **1–3 Stars**: Opens an immediate, structured internal feedback form (service, food, cleanliness, or other) routed directly to management.
- **Protected Admin Dashboard**:
  - Password-authenticated management panel (`/admin`) with light/dark mode and auto-refreshing data.
  - Interactive visualizations built with **Recharts** (rating distribution, issue category breakdown, and recent feedback trends).
  - Real-time feedback review and record management.
- **REST API & Cloud Persistence**:
  - **Express.js** backend backed by **Firebase Firestore**.
  - Environment-based configuration for admin credentials and Firebase Admin SDK secrets.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, React Router, Recharts, Lucide Icons
- **Backend**: Node.js, Express 5, Firebase Admin SDK (Firestore), dotenv, CORS

## Project Structure

```text
bashert-feedback/
├── backend/
│   ├── server.js          # Express REST API & Firestore integration
│   ├── package.json
│   └── .env.example       # Required environment variable template
├── frontend/
│   ├── src/
│   │   └── App.jsx        # Customer rating flow & Admin Analytics Dashboard
│   ├── vercel.json        # SPA rewrite configuration
│   └── package.json
└── .gitignore
```

## Local Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Fill in ADMIN_PASSWORD and your Firebase service account credentials in .env
node server.js
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Security Notes

- Admin authentication requires `ADMIN_PASSWORD` to be configured via environment variables.
- Firebase Admin SDK credentials are loaded strictly from environment variables (`FIREBASE_SERVICE_ACCOUNT_JSON`, `FIREBASE_PROJECT_ID` / `FIREBASE_CLIENT_EMAIL` / `FIREBASE_PRIVATE_KEY`, or `FIREBASE_SERVICE_ACCOUNT_PATH`).
