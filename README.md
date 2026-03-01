# WesoftTech Solution (MERN Full Stack Portfolio)

Production-ready full-stack freelance portfolio platform built with:

- Frontend: React + Vite + Bootstrap 5 + Axios
- Backend: Node.js + Express.js + MongoDB + Mongoose
- Auth: JWT + bcrypt

## Folder Structure

```text
WesoftTech/
|-- Frontend/
|   |-- components/
|   |-- pages/
|   |-- services/
|   |-- context/
|   |-- routes/
|   |-- styles/
|   |-- App.jsx
|   |-- main.jsx
|   |-- index.html
|   |-- package.json
|-- Backend/
|   |-- config/
|   |-- controllers/
|   |-- models/
|   |-- routes/
|   |-- middleware/
|   |-- utils/
|   |-- server.js
|   |-- package.json
```

## Features

- Public pages: Home, About, Services, Portfolio, Pricing, Contact
- Admin auth: Register, Login, Logout, JWT token flow
- Protected admin dashboard
- Project CRUD (admin only for create/update/delete)
- Service CRUD (admin only for create/update/delete)
- Lead management (contact form create + admin list/delete)
- Input validation and centralized error handling
- CORS, Helmet, rate limiting, env-based config
- Responsive startup-style UI with gradients, rounded cards, and animations

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Projects
- `GET /api/projects`
- `POST /api/projects` (admin only)
- `PUT /api/projects/:id` (admin only)
- `DELETE /api/projects/:id` (admin only)

### Services
- `GET /api/services`
- `POST /api/services` (admin only)
- `PUT /api/services/:id` (admin only)
- `DELETE /api/services/:id` (admin only)

### Leads
- `POST /api/contact`
- `GET /api/leads` (admin only)
- `DELETE /api/leads/:id` (admin only)

## Environment Variables

### Backend (`Backend/.env`)
Copy from `Backend/.env.example`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/wesofttech_solution
JWT_SECRET=replace_with_long_secure_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
ADMIN_REGISTRATION_KEY=
```

### Frontend (`Frontend/.env`)
Copy from `Frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run Locally

### 1) Start backend

```bash
cd Backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.

### 2) Start frontend

```bash
cd Frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Production Build

### Frontend

```bash
cd Frontend
npm install
npm run build
npm run preview
```

Deploy `Frontend/dist` to Vercel/Netlify/static host.

### Backend

```bash
cd Backend
npm install
npm start
```

Deploy backend to Render/Railway/AWS/VM and set environment variables.

## Deployment Notes

- Set `CLIENT_URL` to your deployed frontend domain.
- Set `VITE_API_URL` to your deployed backend API URL (`.../api`).
- Use MongoDB Atlas for managed production database.
- Use strong `JWT_SECRET` and keep `.env` files private.
- Optionally set `ADMIN_REGISTRATION_KEY` to lock down admin registration in production.
