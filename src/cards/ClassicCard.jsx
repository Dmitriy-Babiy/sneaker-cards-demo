import { useState } from "react";
import { sneaker, formatPrice, discountPct } from "../mock";
import FavButton from "./FavButton";
import "./ClassicCard.css";

export default function ClassicCard() {
  const p = sneaker;
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(null);

  return (
    <article className="classic" aria-labelledby="classic-title">
      <div className="classic__media">
        <span className="classic__discount" aria-label={`Скидка ${discountPct(p.oldPrice, p.price)} процентов`}>
          −{discountPct(p.oldPrice, p.price)}%
        </span>
        <FavButton className="classic__fav" size={17} />
        <img src={p.image} alt={`${p.brand} ${p.name}`} />
      </div>

      <div className="classic__body">
        <div className="classic__rating">
          <span className="classic__stars" aria-label={`Рейтинг ${p.rating} из 5`}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
            </svg>
            {p.rating}
          </span>
          <span className="classic__reviews">{p.reviews} отзыва</span>
        </div>

        <div className="classic__brand">{p.brand}</div>
        <h3 className="classic__name" id="classic-title">{p.name}</h3>

        <div className="classic__prices">
          <span className="classic__price" aria-label={`Цена со скидкой ${formatPrice(p.price)}`}>
            {formatPrice(p.price)}
          </span>
          <span className="classic__old" aria-label={`Старая цена ${formatPrice(p.oldPrice)}`}>
            {formatPrice(p.oldPrice)}
          </span>
        </div>

        <div className="classic__group" role="radiogroup" aria-label="Цвет">
          <span className="classic__groupLabel">Цвет</span>
          <div className="classic__swatches">
            {p.colors.map((c, i) => (
              <button
                key={c.hex}
                type="button"
                role="radio"
                aria-checked={color === i}
                aria-label={c.name}
                className={"classic__swatch" + (color === i ? " is-active" : "")}
                onClick={() => setColor(i)}
              >
                <span style={{ background: c.hex }} />
              </button>
            ))}
          </div>
        </div>

        <div className="classic__group" role="radiogroup" aria-label="Размер">
          <span className="classic__groupLabel">Размер EU</span>
          <div className="classic__sizes">
            {p.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                className={"classic__size" + (size === s ? " is-active" : "")}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="classic__cta" disabled={size === null}>
          {size === null ? "Выберите размер" : "В корзину"}
        </button>
      </div>
    </article>
  );
}
