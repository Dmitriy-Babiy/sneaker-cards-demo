import { useState } from "react";

export default function FavButton({ className = "", size = 18, children }) {
  const [fav, setFav] = useState(false);
  return (
    <button
      type="button"
      className={className + (fav ? " is-active" : "")}
      aria-label={fav ? "Убрать из избранного" : "В избранное"}
      aria-pressed={fav}
      onClick={() => setFav((v) => !v)}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fav ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" />
      </svg>
      {typeof children === "function" ? children(fav) : children}
    </button>
  );
}
