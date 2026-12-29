# Campus Lost and Found Portal

A full-stack MERN application for reporting lost and found items on campus.

## Technology

- React.js with Vite
- Node.js and Express.js
- MongoDB and Mongoose

## Project Structure

- `frontend/` - React client
- `backend/` - Express REST API

## Backend Setup

1. Create `backend/.env` from `backend/.env.example`.
2. Set `MONGO_URI` to a MongoDB connection string.
3. Install dependencies and start the server:

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

## Frontend Setup

1. Copy `frontend/.env.example` to `frontend/.env` if needed.
2. Install dependencies and start Vite:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## API Endpoints

- `POST /api/items` - Create an item report
- `GET /api/items` - Get all item reports
- `GET /api/items/:id` - Get one item report
- `PUT /api/items/:id` - Update an item report or status
- `DELETE /api/items/:id` - Delete an item report
- `GET /api/dashboard` - Get report statistics

Do not commit `node_modules`, `.env` files, database credentials, or secrets.
