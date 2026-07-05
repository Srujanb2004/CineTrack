import { useEffect } from "react";

export default function MovieDetail({ item, onBack, backLabel = "Back to Catalogue", children }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [item]);

  const year = item.release_date ? item.release_date.slice(0, 4) : null;
  const meta = [
    year,
    item.media_type === "tv" ? "TV Show" : item.media_type === "movie" ? "Movie" : null,
    item.genres,
    item.tmdb_rating != null ? `★ ${Number(item.tmdb_rating).toFixed(1)} TMDB` : null,
  ].filter(Boolean);

  return (
    <div className="detail-page">
      <button className="back-link" onClick={onBack}>
        &lt; {backLabel}
      </button>

      <h2 className="detail-title">
        {item.title}
        {year && ` (${year})`}
      </h2>

      <div className="detail-grid">
        <div className="detail-media">
          {item.poster_path && (
            <img
              src={`https://image.tmdb.org/t/p/w780${item.poster_path}`}
              alt={item.title}
            />
          )}
        </div>

        <div className="detail-info">
          <p className="detail-meta">
            {meta.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </p>

          <p className="detail-overview">
            {item.overview || item.synopsis || "No description available for this title."}
          </p>

          {children}
        </div>
      </div>
    </div>
  );
}
