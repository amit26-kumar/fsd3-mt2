# Campus Lost and Found Portal

Students can report lost or found items, browse and filter reports, view details, and update their status.

## Technology

React, Vite, Node.js, Express, MongoDB, Mongoose and the Fetch API.

## Structure

- `frontend/src/components/` contains shared navigation, forms, lists and status badges.
- `frontend/src/pages/` contains the dashboard, reporting, browsing and details pages.
- `frontend/src/services/` contains API calls.
- `backend/config/` contains the database connection.
- `backend/models/` contains the item schema.
- `backend/controllers/` and `backend/routes/` implement the REST API.

## Local setup

Use Node.js 20.19+ or 22.12+.

### Backend

Copy `backend/.env.example` to `backend/.env` and set the connection string for your MongoDB instance. The application selects the `CampusLostFoundDB` database and uses the `items` collection.

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER/
PORT=5000
```

```sh
cd backend
npm install
npm run dev
```

### Frontend

Copy `frontend/.env.example` to `frontend/.env` if needed. Set the API base URL, including `/api`.

```env
VITE_API_URL=http://localhost:5000/api
```

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| POST | /api/items | Create an Open report |
| GET | /api/items | List reports |
| GET | /api/items/:id | Retrieve a report |
| PUT | /api/items/:id | Update a report or status |
| DELETE | /api/items/:id | Delete a report |
| GET | /api/dashboard | Get report counts |

## Render

The backend uses the `backend` root and `npm start` as its start command. The frontend uses the `frontend` root, `npm run build` as its build command, and `dist` as its publish directory. Set `VITE_API_URL` to the deployed backend URL followed by `/api`. Configure a frontend rewrite to `/index.html` for direct page navigation.

