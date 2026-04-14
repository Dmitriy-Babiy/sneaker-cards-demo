import { useState } from "react";
import { sneaker, formatPrice } from "../mock";
import FavButton from "./FavButton";
import "./EditorialCard.css";

export default function EditorialCard() {
  const p = sneaker;
  const [color, setColor] = useState(2);
  const [size, setSize] = useState(null);
  const words = p.name.split(" ");

  return (
    <article className="ed" aria-labelledby="ed-title">
      <header className="ed__topbar">
        <span className="ed__index">N° 01</span>
        <span className="ed__tag">{p.tag}</span>
        <FavButton className="ed__fav" size={12}>
          {(fav) => <span className="ed__favLabel">{fav ? "Saved" : "Save"}</span>}
        </FavButton>
      </header>

      <figure className="ed__media">
        <img src={p.image} alt={`${p.brand} ${p.name}`} />
        <figcaption className="ed__mediaLabel">{p.brand}</figcaption>
      </figure>

      <div className="ed__content">
        <h3 id="ed-title" className="ed__name">
          {words.map((w, i) => (
            <span key={i} className={i === 1 ? "ed__nameAccent" : ""}>{w} </span>
          ))}
        </h3>

        <div className="ed__rating">
          <span className="ed__star" aria-hidden="true">★</span>
          <span>{p.rating}</span>
          <span className="ed__reviews">· {p.reviews} отзыва</span>
        </div>

        <div className="ed__row" role="radiogroup" aria-label="Цвет">
          <span className="ed__selLabel">Цвет</span>
          <div className="ed__colors">
            {p.colors.map((c, i) => (
              <button
                key={c.hex}
                type="button"
                role="radio"
                aria-checked={color === i}
                aria-label={c.name}
                className={"ed__color" + (color === i ? " is-active" : "")}
                onClick={() => setColor(i)}
              >
                <span style={{ background: c.hex }} />
              </button>
            ))}
          </div>
        </div>

        <div className="ed__row" role="radiogroup" aria-label="Размер">
          <span className="ed__selLabel">EU</span>
          <div className="ed__sizes">
            {p.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                className={"ed__size" + (size === s ? " is-active" : "")}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="ed__footer">
          <span className="ed__price">{formatPrice(p.price)}</span>
          <button type="button" className="ed__cta" disabled={size === null}>
            <span>{size === null ? "Размер?" : "Заказать"}</span>
            <span className="ed__arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  );
}
