from sqlalchemy import Column, DateTime, Float, Integer, String, Text
from sqlalchemy.sql import func

from .database import Base


class WatchlistItem(Base):
    __tablename__ = "watchlist_items"

    id = Column(Integer, primary_key=True, index=True)
    tmdb_id = Column(Integer, index=True, nullable=False)
    media_type = Column(String, nullable=False)  # "movie" or "tv"
    title = Column(String, nullable=False)
    poster_path = Column(String, nullable=True)
    release_date = Column(String, nullable=True)
    genres = Column(String, nullable=True)  # comma-separated genre names
    tmdb_rating = Column(Float, nullable=True)
    synopsis = Column(Text, nullable=True)
    status = Column(String, default="plan_to_watch", nullable=False)
    user_rating = Column(Float, nullable=True)
    added_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
