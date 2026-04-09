# FastAPI Backend

## Run locally

1. Start MongoDB:
   - `docker compose up -d mongodb`
2. Create a virtual environment inside `backend/`.
3. Install packages:
   - `pip install -r requirements.txt`
4. Copy `.env.example` to `.env`.
5. Start the API:
   - `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`

## Available routes

- `GET /api/v1/dashboard`
- `GET /api/v1/config`
- `PUT /api/v1/config`
- `GET /api/v1/api-keys`
- `GET /api/v1/users`
- `GET /api/v1/billing`
- `GET /api/v1/payments`
- `GET /api/v1/playground`
- `POST /api/v1/playground/test`
- `GET /api/v1/chat`
- `WS /api/v1/chat/stream/{session_id}`
- `POST /api/v1/voice/session`
