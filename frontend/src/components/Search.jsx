import { useEffect, useRef, useState } from "react";
import { addToWatchlist, getWatchlist, searchTitles } from "../api";
import Carousel from "./Carousel";
import MovieDetail from "./MovieDetail";

// Featured/Popular movies
const FEATURED_MOVIES = [
  {
    tmdb_id: 550,
    title: "Fight Club",
    media_type: "movie",
    release_date: "1999-10-15",
    tmdb_rating: 8.8,
    poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    overview: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into much more."
  },
  {
    tmdb_id: 278,
    title: "The Shawshank Redemption",
    media_type: "movie",
    release_date: "1994-10-14",
    tmdb_rating: 9.3,
    poster_path: "/q6725aR8Zs4IwGMC89eNQCXuxSf.jpg",
    overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
  },
  {
    tmdb_id: 238,
    title: "The Godfather",
    media_type: "movie",
    release_date: "1972-03-24",
    tmdb_rating: 9.2,
    poster_path: "/3bhkrj58Vtu7enYsRolD1cjexnS.jpg",
    overview: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his youngest son."
  },
  {
    tmdb_id: 240,
    title: "The Godfather Part II",
    media_type: "movie",
    release_date: "1974-12-20",
    tmdb_rating: 9.0,
    poster_path: "/fVzcSJFAXNtSG0HH2KNcGY8O33m.jpg",
    overview: "The early life and career of Vito Corleone in 1920s New York is portrayed, while his son Michael expands the family empire."
  },
  {
    tmdb_id: 129,
    title: "Spirited Away",
    media_type: "movie",
    release_date: "2001-07-20",
    tmdb_rating: 8.6,
    poster_path: "/39wmItQLEmjimJsDVGhO6gz2yfm.jpg",
    overview: "During her family's move to the suburbs, a sullen girl wanders into a world ruled by gods, witches, and spirits."
  },
  {
    tmdb_id: 496243,
    title: "Top Gun: Maverick",
    media_type: "movie",
    release_date: "2022-05-27",
    tmdb_rating: 8.5,
    poster_path: "/qJn4Yk2b65cris6tfyx74h94XZe.jpg",
    overview: "After thirty years, Maverick is still pushing the envelope as a top naval aviator, but he must confront his past."
  },
  {
    tmdb_id: 680,
    title: "Pulp Fiction",
    media_type: "movie",
    release_date: "1994-10-14",
    tmdb_rating: 8.9,
    poster_path: "/dM2w364MScsjFjS91lb341fa8yn.jpg",
    overview: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption."
  },
  {
    tmdb_id: 155,
    title: "The Dark Knight",
    media_type: "movie",
    release_date: "2008-07-18",
    tmdb_rating: 9.0,
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    overview: "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest tests."
  }
];

export default function Search({ onNavigate }) {
  const [query, setQuery] = useState("");
  const [mediaType, setMediaType] = useState("movie");
  const [results, setResults] = useState([]);
  const [addedIds, setAddedIds] = useState(new Set());
  const [selected, setSelected] = useState(null);
  const savedScroll = useRef(0);

  // Sync "Added" state with the real watchlist so it survives tab switches
  useEffect(() => {
    getWatchlist().then((items) => {
      setAddedIds(new Set(items.map((i) => i.tmdb_id)));
    });
  }, []);

  // Restore browsing position when returning from a detail page
  useEffect(() => {
    if (!selected) {
      window.scrollTo({ top: savedScroll.current, behavior: "auto" });
    }
  }, [selected]);

  function openDetail(item) {
    savedScroll.current = window.scrollY;
    setSelected(item);
  }

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    const data = await searchTitles(query, mediaType);
    setResults(data);
  }

  async function handleAdd(tmdbId) {
    await addToWatchlist(tmdbId, mediaType);
    setAddedIds((prev) => new Set(prev).add(tmdbId));
  }

  const renderCard = (r) => (
    <div
      className="card"
      onClick={(e) => {
        if (e.target.closest("button")) return;
        openDetail(r);
      }}
    >
      {r.poster_path && (
        <img src={`https://image.tmdb.org/t/p/w500${r.poster_path}`} alt={r.title} />
      )}
      <div className="card-overlay">
        <h3>{r.title}</h3>
        <p className="muted">
          {r.release_date && <span>{r.release_date.slice(0, 4)}</span>}
          {r.tmdb_rating != null && <span>★ {r.tmdb_rating.toFixed(1)}</span>}
        </p>
        <p className="overview">{r.overview}</p>
        <button disabled={addedIds.has(r.tmdb_id)} onClick={() => handleAdd(r.tmdb_id)}>
          {addedIds.has(r.tmdb_id) ? "✓ Added" : "+ Watchlist"}
        </button>
      </div>
    </div>
  );

  if (selected) {
    return (
      <MovieDetail item={selected} onBack={() => setSelected(null)}>
        <div className="detail-actions">
          <button
            className="btn-outline"
            disabled={addedIds.has(selected.tmdb_id)}
            onClick={() => handleAdd(selected.tmdb_id)}
          >
            {addedIds.has(selected.tmdb_id) ? "✓ In Watchlist" : "+ Add to Watchlist"}
          </button>
        </div>
      </MovieDetail>
    );
  }

  return (
    <div>
      <div className="section-header">
        <h2>Find Your Next Watch</h2>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie or TV show..."
        />
        <select value={mediaType} onChange={(e) => setMediaType(e.target.value)}>
          <option value="movie">Movie</option>
          <option value="tv">TV Show</option>
        </select>
        <button type="submit">Search</button>
      </form>

      {/* Search Results */}
      {results.length > 0 && (
        <Carousel title="Search Results" items={results} renderItem={renderCard} />
      )}

      {/* Featured Movies - Always displayed */}
      <Carousel
        title="Popular Right Now"
        items={FEATURED_MOVIES}
        renderItem={renderCard}
        onWatchAll={() => onNavigate && onNavigate("watchlist")}
        watchAllLabel="My Watchlist"
      />
    </div>
  );
}
