import { useRef } from "react";
import "../styles/Carousel.css";

export default function Carousel({ title, items, renderItem, onWatchAll, watchAllLabel = "Watch All" }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="carousel-section">
      <div className="carousel-header">
        <h2>
          {title}
          {onWatchAll && (
            <>
              {" "}
              <span style={{ color: "var(--text-muted)" }}>|</span>{" "}
              <button
                onClick={onWatchAll}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--orange)",
                  font: "inherit",
                  letterSpacing: "inherit",
                  padding: 0,
                  cursor: "pointer",
                }}
              >
                {watchAllLabel}
              </button>
            </>
          )}
        </h2>
        <div className="carousel-controls">
          <button className="carousel-arrow" onClick={() => scroll("left")} aria-label="Scroll left">
            ❮
          </button>
          <button className="carousel-arrow" onClick={() => scroll("right")} aria-label="Scroll right">
            ❯
          </button>
        </div>
      </div>

      <div className="carousel-container">
        <button className="carousel-edge-arrow left" onClick={() => scroll("left")} aria-label="Scroll left">
          ❮
        </button>
        <div className="carousel-track" ref={scrollRef}>
          {items.map((item) => (
            <div key={item.id || item.tmdb_id} className="carousel-item">
              {renderItem(item)}
            </div>
          ))}
        </div>
        <button className="carousel-edge-arrow right" onClick={() => scroll("right")} aria-label="Scroll right">
          ❯
        </button>
      </div>
    </div>
  );
}
