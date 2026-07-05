import { useEffect, useRef, useState } from "react";
import { deleteWatchlistItem, getWatchlist, updateWatchlistItem } from "../api";
import Carousel from "./Carousel";
import MovieDetail from "./MovieDetail";
import StarRating from "./StarRating";

const STATUSES = ["plan_to_watch", "watching", "completed"];

export default function Watchlist() {
  const [items, setItems] = useState([]);
  const [grouped, setGrouped] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const savedScroll = useRef(0);

  // Restore browsing position when returning from a detail page
  useEffect(() => {
    if (selectedId === null) {
      window.scrollTo({ top: savedScroll.current, behavior: "auto" });
    }
  }, [selectedId]);

  function openDetail(id) {
    savedScroll.current = window.scrollY;
    setSelectedId(id);
  }

  async function load() {
    const data = await getWatchlist();
    setItems(data);
    groupByStatus(data);
  }

  function groupByStatus(data) {
    const groups = {};
    STATUSES.forEach(status => {
      groups[status] = data.filter(item => item.status === status);
    });
    setGrouped(groups);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleStatusChange(id, status) {
    await updateWatchlistItem(id, { status });
    load();
  }

  async function handleRatingChange(id, user_rating) {
    await updateWatchlistItem(id, { user_rating: Number(user_rating) });
    load();
  }

  async function handleDelete(id) {
    await deleteWatchlistItem(id);
    load();
  }

  const renderCard = (item) => (
    <div className="card" onClick={() => openDetail(item.id)}>
      {item.poster_path && (
        <img src={`https://image.tmdb.org/t/p/w500${item.poster_path}`} alt={item.title} />
      )}
      <div className="card-overlay">
        <h3>{item.title}</h3>
        <p className="muted">
          {item.genres && <span>{item.genres}</span>}
        </p>
        {item.user_rating != null && (
          <StarRating value={item.user_rating} readOnly size="1rem" />
        )}
        <p className="overview">{item.synopsis}</p>
      </div>
    </div>
  );

  const selected = items.find((i) => i.id === selectedId);

  if (selected) {
    return (
      <MovieDetail
        item={selected}
        onBack={() => setSelectedId(null)}
        backLabel="Back to Watchlist"
      >
        <label>
          Status
          <select
            value={selected.status}
            onChange={(e) => handleStatusChange(selected.id, e.target.value)}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </label>

        <label>
          Your rating
          <StarRating
            value={selected.user_rating ?? 0}
            onChange={(stars) => handleRatingChange(selected.id, stars)}
          />
        </label>

        <div className="detail-actions">
          <button
            className="btn-outline"
            onClick={() => {
              handleDelete(selected.id);
              setSelectedId(null);
            }}
          >
            Remove from Watchlist
          </button>
        </div>
      </MovieDetail>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h2>My Watchlist</h2>
      </div>

      {STATUSES.map(status => (
        grouped[status]?.length > 0 && (
          <Carousel
            key={status}
            title={status.replace(/_/g, " ")}
            items={grouped[status]}
            renderItem={renderCard}
          />
        )
      ))}

      {items.length === 0 && (
        <div className="empty-state">
          <p>Your watchlist is empty. Search for movies to get started!</p>
        </div>
      )}
    </div>
  );
}
