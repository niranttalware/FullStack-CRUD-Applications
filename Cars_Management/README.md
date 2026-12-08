# GarageHub – Cars Management

Car inventory app with image upload. **Angular 19** frontend, **Node.js/Express** backend, **MySQL** database.

```
Cars_Management/
├── backend/    Express API (port 3000) + image uploads
└── frontend/   Angular UI (port 4200)
```

## Prerequisites
- Node.js 18+
- MySQL 8 running locally

## 1. Backend
```bash
cd backend
npm install
cp .env.example .env      # then set DB_PASSWORD (and DB_USERNAME if not root)
npm run db:init           # creates cars_manag_system database and cars table (schema.sql)
npm run dev               # nodemon; use `npm start` for plain node
```
API runs on http://localhost:3000. `.env` is git-ignored.

| Variable | Default | Purpose |
|---|---|---|
| PORT | 3000 | API port |
| DB_HOST / DB_PORT | localhost / 3306 | MySQL server |
| DB_USERNAME / DB_PASSWORD | root / (empty) | MySQL credentials |
| DB_NAME | cars_manag_system | Database name |

### Endpoints (`/api/cars`)
| Method | Path | Description |
|---|---|---|
| GET | `/` | List cars |
| GET | `/:id` | Get one car |
| POST | `/` | Create car |
| PUT | `/:id` | Update car |
| DELETE | `/:id` | Delete car |
| POST | `/uploads` | Upload image (multipart field `image`, max 5 MB) |
| GET | `/uploads/<file>` | Serve uploaded image |

## 2. Frontend
```bash
cd frontend
npm install
npm start                 # http://localhost:4200
```
The API URL is set in `frontend/src/environments/environment.ts`.
