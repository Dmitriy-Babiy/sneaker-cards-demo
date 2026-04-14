import { useState } from "react";
import { sneaker, formatPrice } from "../mock";
import FavButton from "./FavButton";
import "./PremiumCard.css";

export default function PremiumCard() {
  const p = sneaker;
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(null);

  return (
    <article className="premium" aria-labelledby="premium-title">
      <div className="premium__frame">
        <div className="premium__tag">{p.tag}</div>

        <div className="premium__media">
          <FavButton className="premium__fav" size={20} />
          <img src={p.image} alt={`${p.brand} ${p.name}`} />
        </div>

        <div className="premium__body">
          <div className="premium__meta">{p.colors.length} цвета · mens</div>
          <h3 id="premium-title" className="premium__name">{p.name}</h3>

          <div className="premium__rating" aria-label={`Рейтинг ${p.rating} из 5 на основе ${p.reviews} отзывов`}>
            <span className="premium__stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="11" height="11" viewBox="0 0 24 24"
                     fill={i < Math.round(p.rating) ? "currentColor" : "none"}
                     stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
                </svg>
              ))}
            </span>
            <span className="premium__ratingVal">{p.rating}</span>
            <span className="premium__ratingRev">· {p.reviews} отзыва</span>
          </div>

          <div className="premium__price">{formatPrice(p.price)}</div>

          <div className="premium__row" role="radiogroup" aria-label="Цвет">
            <span className="premium__rowLabel">Цвет</span>
            <div className="premium__swatches">
              {p.colors.map((c, i) => (
                <button
                  key={c.hex}
                  type="button"
                  role="radio"
                  aria-checked={color === i}
                  aria-label={c.name}
                  className={"premium__swatch" + (i === color ? " is-active" : "")}
                  onClick={() => setColor(i)}
                >
                  <span style={{ background: c.hex }} />
                </button>
              ))}
            </div>
          </div>

          <div className="premium__row" role="radiogroup" aria-label="Размер">
            <span className="premium__rowLabel">EU</span>
            <div className="premium__sizes">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  className={"premium__size" + (size === s ? " is-active" : "")}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button type="button" className="premium__cta" disabled={size === null}>
            <span>{size === null ? "Выберите размер" : "В корзину"}</span>
            {size !== null && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
