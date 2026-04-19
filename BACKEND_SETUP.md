# Backend + AI Setup

## 1) Install dependencies

```bash
npm install
npm --prefix backend install
```

## 2) Configure environment

- Copy `.env.example` to `.env`
- Copy `backend/.env.example` to `backend/.env`
- Set `OPENAI_API_KEY` in `backend/.env` for live AI responses

## 3) Run frontend + backend

```bash
npm run dev:full
```

Frontend runs on Vite default port and backend runs on `http://localhost:4000`.

## API endpoints

- `GET /api/health`
- `GET /api/landing`
- `GET /api/dashboard`
- `GET /api/opportunities`
- `GET /api/loans`
- `POST /api/ai/chat`
- `POST /api/ai/predictor`
