# CineTrack

A full-stack movie & TV watchlist app with a cinema-themed UI. Search titles, build a
personal watchlist, track watch status, rate what you've seen with a 5-star system, and
visualize your viewing habits on an analytics dashboard.

- **Backend:** FastAPI + SQLAlchemy + PostgreSQL
- **Data:** TMDB API (search, ratings, genres, posters) + a Wikipedia scraper (BeautifulSoup) for extended synopses
- **Frontend:** React (Vite) + Recharts for genre and rating analytics

## Features

- **Search** movies and TV shows in real time via the TMDB API.
- **Watchlist** with add/remove and duplicate prevention.
- **Detail pages** for every title with poster, metadata, and synopsis.
- **Watch-status tracking** — plan to watch / watching / completed.
- **5-star ratings** for titles you've finished.
- **Dashboard** — headline stats plus genre breakdown and rating-trend charts.

## How it works

1. You search a movie/show (the backend queries TMDB).
2. You add it to your watchlist — the backend fetches full details from TMDB, scrapes an
   extended synopsis from Wikipedia, and stores everything in PostgreSQL.
3. You track status and rate what you've watched.
4. The Dashboard tab charts your watchlist by genre and your ratings over time.

No login/auth — single-user local app.

## Setup

### 1. Get a TMDB API key

1. Create a free account at https://www.themoviedb.org/signup
2. Go to Settings → API → request an API key (choose "Developer", fill the short form).
3. Copy the **API Key (v3 auth)** value.

### 2. Set up PostgreSQL

Install Postgres locally, or use a free hosted instance like [Neon](https://neon.tech) or
Supabase, then create a database:

```sql
CREATE DATABASE cinetrack;
```

### 3. Configure the backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your own values:

```
TMDB_API_KEY=<paste your key>
DATABASE_URL=postgresql://<user>:<password>@localhost:5432/cinetrack
```

### 4. Run the backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows (use: source venv/bin/activate on macOS/Linux)
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at http://localhost:8000. Tables are created automatically on first run.
Interactive API docs: http://localhost:8000/docs

### 5. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at http://localhost:5173.

## Project structure

```
backend/
  app/
    main.py       # FastAPI app + all routes
    database.py   # Postgres connection/session
    models.py     # WatchlistItem table
    schemas.py    # Pydantic request/response shapes
    tmdb.py       # TMDB API client
    scraper.py    # Wikipedia synopsis scraper
    crud.py       # DB read/write logic
frontend/
  src/
    api.js               # fetch wrappers for the backend
    App.jsx              # layout, hero, tab switcher, footer
    components/
      Search.jsx         # search TMDB, featured titles, add to watchlist
      Watchlist.jsx      # view/update/delete watchlist items
      Dashboard.jsx      # stat tiles + Recharts genre/rating charts
      Carousel.jsx       # horizontal-scrolling poster row
      MovieDetail.jsx    # full title detail page
      StarRating.jsx     # 5-star rating widget
```

## Tech stack

React · Vite · Recharts · FastAPI · SQLAlchemy · PostgreSQL · TMDB API · BeautifulSoup
