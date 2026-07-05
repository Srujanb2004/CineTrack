import { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard";
import Search from "./components/Search";
import Watchlist from "./components/Watchlist";
import "./App.css";

const TABS = {
  search: { label: "Home", component: Search },
  watchlist: { label: "Watchlist", component: Watchlist },
  dashboard: { label: "Dashboard", component: Dashboard },
};

// Featured title for the hero section
const HERO = {
  label: "Out Now",
  title: "Dune: Part Two",
  overview:
    "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Track it, rate it, and build your watchlist with CineTrack.",
  backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
};

function App() {
  const [tab, setTab] = useState("search");
  const [scrolled, setScrolled] = useState(false);
  const ActiveTab = TABS[tab].component;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="app">
      <header className={scrolled || tab !== "search" ? "scrolled" : ""}>
        <h1 className="logo" onClick={() => setTab("search")}>
          CINE<span>TRACK</span>
        </h1>
        <nav>
          {Object.entries(TABS).map(([key, { label }]) => (
            <button
              key={key}
              className={tab === key ? "active" : ""}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      {tab === "search" && (
        <div className="hero" style={{ backgroundImage: `url(${HERO.backdrop})` }}>
          <div className="hero-content">
            <p className="hero-label">{HERO.label}</p>
            <h2>{HERO.title}</h2>
            <p>{HERO.overview}</p>
            <button className="btn-primary" onClick={() => setTab("watchlist")}>
              My Watchlist
            </button>
          </div>
        </div>
      )}

      <main className={tab !== "search" ? "page-offset" : ""}>
        <ActiveTab onNavigate={setTab} />
      </main>

      <footer>
        <p className="copyright">© 2026 CineTrack. Built with React + FastAPI.</p>
        <p className="attribution">
          Movie data and images from{" "}
          <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">
            TMDB
          </a>
          . This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </footer>
    </div>
  );
}

export default App;
