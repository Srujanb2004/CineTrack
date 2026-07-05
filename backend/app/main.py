from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from . import crud, models, schemas, tmdb
from .database import Base, engine, get_db

Base.metadata.create_all(bind=engine)

app = FastAPI(title="CineTrack API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/search", response_model=list[schemas.SearchResult])
def search(query: str, media_type: str = "movie"):
    if media_type not in ("movie", "tv"):
        raise HTTPException(400, "media_type must be 'movie' or 'tv'")
    results = tmdb.search(query, media_type)
    return [
        schemas.SearchResult(
            tmdb_id=r["id"],
            media_type=media_type,
            title=r.get("title") or r.get("name"),
            poster_path=r.get("poster_path"),
            release_date=r.get("release_date") or r.get("first_air_date"),
            tmdb_rating=r.get("vote_average"),
            overview=r.get("overview"),
        )
        for r in results
    ]


@app.post("/watchlist", response_model=schemas.WatchlistItemOut)
def add_to_watchlist(payload: schemas.AddToWatchlist, db: Session = Depends(get_db)):
    if payload.media_type not in ("movie", "tv"):
        raise HTTPException(400, "media_type must be 'movie' or 'tv'")
    return crud.add_to_watchlist(db, payload.tmdb_id, payload.media_type)


@app.get("/watchlist", response_model=list[schemas.WatchlistItemOut])
def read_watchlist(status: str | None = None, db: Session = Depends(get_db)):
    return crud.get_watchlist(db, status)


@app.patch("/watchlist/{item_id}", response_model=schemas.WatchlistItemOut)
def update_watchlist(item_id: int, payload: schemas.UpdateWatchlistItem, db: Session = Depends(get_db)):
    item = crud.get_watchlist_item(db, item_id)
    if item is None:
        raise HTTPException(404, "Watchlist item not found")
    return crud.update_watchlist_item(db, item, payload.status, payload.user_rating)


@app.delete("/watchlist/{item_id}", status_code=204)
def delete_watchlist(item_id: int, db: Session = Depends(get_db)):
    item = crud.get_watchlist_item(db, item_id)
    if item is None:
        raise HTTPException(404, "Watchlist item not found")
    crud.delete_watchlist_item(db, item)


@app.get("/analytics/genres", response_model=list[schemas.GenreCount])
def genre_analytics(db: Session = Depends(get_db)):
    return crud.get_genre_counts(db)


@app.get("/analytics/ratings", response_model=list[schemas.RatingPoint])
def rating_analytics(db: Session = Depends(get_db)):
    items = crud.get_rating_points(db)
    return [
        schemas.RatingPoint(title=i.title, user_rating=i.user_rating, added_at=i.added_at)
        for i in items
    ]
