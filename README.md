# Academic Learning Curve Analyzer (ALCA)

Production-ready MERN full-stack app to track, analyze, and visualize academic performance.

## Tech Stack

- Frontend: React (Vite), Tailwind CSS, Framer Motion, Recharts
- Backend: Node.js, Express.js
- Database: MongoDB Atlas (Mongoose)
- Auth: JWT + bcrypt
- State: Context API
- Extras: Toast notifications, dark mode, PDF report export

## Project Structure

```text
client/
  src/
    animations/
    components/
    context/
    pages/
    services/
server/
  config/
  controllers/
  middleware/
  models/
  routes/
```

## MongoDB Atlas Setup

1. Create a MongoDB Atlas cluster.
2. Add your IP to Atlas Network Access.
3. Create a DB user in Database Access.
4. Copy your connection string.

## Environment Variables

### Backend (`server/.env`)

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

### Frontend (`client/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

## Install & Run

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/records`
- `POST /api/records`
- `PUT /api/records/:id`
- `DELETE /api/records/:id`
- `GET /api/records/analytics`

## Features

- JWT auth with protected routes
- Record CRUD with input validation
- Dashboard cards and animated charts
- Semester-wise line chart + subject-wise bar chart
- Average marks and performance trend detection
- AI-style suggestion: focus on weak subjects
- Downloadable PDF academic report
- Responsive modern UI with dark mode
