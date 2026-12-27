# MovieDock – Movie Management

Movie library with live search, generated posters and restorable deletes. **Angular 19** frontend, **Node.js/Express** backend, **MongoDB** database.

```
Movie_Management/
├── backend/    Express API (port 3000)
└── frontend/   Angular UI (port 4200)
```

## Features
- Search by title, year or description as you type
- Posters drawn from each movie's title, so no image files are needed
- Add and edit with validation and a live poster preview
- Soft delete: removed movies move to their own tab and can be restored
- Sort by title, release year or date added
- Responsive from small phones to wide desktops

## Prerequisites
- Node.js 18.19+
- MongoDB running locally

## 1. Backend
```bash
cd backend
npm install
cp .env.example .env      # defaults work with a local MongoDB
npm run db:seed           # optional: adds 16 sample movies from 2024 and 2025
npm run dev               # nodemon; use `npm start` for plain node
```
API runs on http://localhost:3000. `.env` is git-ignored.

| Variable | Default | Purpose |
|---|---|---|
| PORT | 3000 | API port |
| MONGO_URL | mongodb://localhost:27017 | MongoDB server |
| DB_NAME | Movies_Data | Database name |

### Endpoints (`/movies`)
| Method | Path | Description |
|---|---|---|
| GET | `/` | List movies, including removed ones (`isDeleted: true`) |
| GET | `/:id` | Get one movie |
| POST | `/` | Create movie |
| PUT | `/:id` | Update movie; send `{ "isDeleted": false }` to restore one |
| DELETE | `/:id` | Mark movie as deleted |

## 2. Frontend
```bash
cd frontend
npm install
npm start                 # http://localhost:4200
npm test                  # unit tests
```
The API URL is set in `frontend/src/app/services/movies.service.ts`.
