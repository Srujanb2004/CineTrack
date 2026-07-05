import { useState } from "react";

export default function StarRating({ value = 0, onChange, readOnly = false, size = "1.6rem" }) {
  const [hovered, setHovered] = useState(0);
  const display = hovered || Math.round(value || 0);

  if (readOnly) {
    return (
      <span className="star-rating readonly" style={{ fontSize: size }} aria-label={`Rated ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= Math.round(value || 0) ? "star filled" : "star"}>
            ★
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="star-rating" style={{ fontSize: size }} onMouseLeave={() => setHovered(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={n <= display ? "star filled" : "star"}
          onMouseEnter={() => setHovered(n)}
          onClick={() => onChange(n)}
          aria-label={`Rate ${n} out of 5 stars`}
        >
          ★
        </button>
      ))}
    </span>
  );
}
