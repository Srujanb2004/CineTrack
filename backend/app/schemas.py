from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class SearchResult(BaseModel):
    tmdb_id: int
    media_type: str
    title: str
    poster_path: Optional[str] = None
    release_date: Optional[str] = None
    tmdb_rating: Optional[float] = None
    overview: Optional[str] = None


class AddToWatchlist(BaseModel):
    tmdb_id: int
    media_type: str  # "movie" or "tv"


class UpdateWatchlistItem(BaseModel):
    status: Optional[str] = None
    user_rating: Optional[float] = Field(None, ge=0, le=5)


class WatchlistItemOut(BaseModel):
    id: int
    tmdb_id: int
    media_type: str
    title: str
    poster_path: Optional[str] = None
    release_date: Optional[str] = None
    genres: Optional[str] = None
    tmdb_rating: Optional[float] = None
    synopsis: Optional[str] = None
    status: str
    user_rating: Optional[float] = None
    added_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class GenreCount(BaseModel):
    genre: str
    count: int


class RatingPoint(BaseModel):
    title: str
    user_rating: float
    added_at: Optional[datetime] = None
