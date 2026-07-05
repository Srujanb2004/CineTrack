from sqlalchemy.orm import Session

from . import models, scraper, tmdb


def add_to_watchlist(db: Session, tmdb_id: int, media_type: str) -> models.WatchlistItem:
    existing = (
        db.query(models.WatchlistItem)
        .filter(
            models.WatchlistItem.tmdb_id == tmdb_id,
            models.WatchlistItem.media_type == media_type,
        )
        .first()
    )
    if existing:
        return existing

    details = tmdb.get_details(tmdb_id, media_type)
    genre_names = [g["name"] for g in details.get("genres", [])]
    title = details.get("title") or details.get("name")

    item = models.WatchlistItem(
        tmdb_id=tmdb_id,
        media_type=media_type,
        title=title,
        poster_path=details.get("poster_path"),
        release_date=details.get("release_date") or details.get("first_air_date"),
        genres=", ".join(genre_names) if genre_names else None,
        tmdb_rating=details.get("vote_average"),
        synopsis=scraper.get_extended_synopsis(title) or details.get("overview"),
        status="plan_to_watch",
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def get_watchlist(db: Session, status: str | None = None) -> list[models.WatchlistItem]:
    query = db.query(models.WatchlistItem)
    if status:
        query = query.filter(models.WatchlistItem.status == status)
    return query.order_by(models.WatchlistItem.added_at.desc()).all()


def get_watchlist_item(db: Session, item_id: int) -> models.WatchlistItem | None:
    return db.query(models.WatchlistItem).filter(models.WatchlistItem.id == item_id).first()


def update_watchlist_item(
    db: Session, item: models.WatchlistItem, status: str | None, user_rating: float | None
) -> models.WatchlistItem:
    if status is not None:
        item.status = status
    if user_rating is not None:
        item.user_rating = user_rating
    db.commit()
    db.refresh(item)
    return item


def delete_watchlist_item(db: Session, item: models.WatchlistItem) -> None:
    db.delete(item)
    db.commit()


def get_genre_counts(db: Session) -> list[dict]:
    items = db.query(models.WatchlistItem).filter(models.WatchlistItem.genres.isnot(None)).all()
    counts: dict[str, int] = {}
    for item in items:
        for genre in item.genres.split(", "):
            counts[genre] = counts.get(genre, 0) + 1
    return [{"genre": genre, "count": count} for genre, count in sorted(counts.items(), key=lambda x: -x[1])]


def get_rating_points(db: Session) -> list[models.WatchlistItem]:
    return (
        db.query(models.WatchlistItem)
        .filter(models.WatchlistItem.user_rating.isnot(None))
        .order_by(models.WatchlistItem.added_at.asc())
        .all()
    )
