import ClassicCard from "./cards/ClassicCard";
import PremiumCard from "./cards/PremiumCard";
import EditorialCard from "./cards/EditorialCard";
import "./App.css";

const variants = [
  {
    key: "classic",
    title: "Classic",
    desc: "Ozon / WB · бейдж, рейтинг, кнопка «В корзину».",
    Component: ClassicCard,
  },
  {
    key: "premium",
    title: "Premium",
    desc: "Nike · минимализм, свотчи, строгий CTA.",
    Component: PremiumCard,
  },
  {
    key: "editorial",
    title: "Editorial",
    desc: "Бутик · serif-типографика, тёплая палитра.",
    Component: EditorialCard,
  },
];

export default function App() {
  return (
    <div className="page">
      <header className="page__header">
        <div className="page__kicker">Brainstorm · Product card</div>
        <h1 className="page__title">
          Три дизайна <em>— одна</em> плитка
        </h1>
        <p className="page__lead">
          Маркетплейс-формат: компактная карточка для сетки каталога.
          Один мок, три визуальные интонации.
        </p>
      </header>

      <main className="page__row">
        {variants.map(({ key, title, desc, Component }, i) => (
          <section key={key} className="variant">
            <div className="variant__head">
              <span className="variant__num">0{i + 1}</span>
              <h2 className="variant__title">{title}</h2>
            </div>
            <p className="variant__desc">{desc}</p>
            <div className="variant__stage">
              <Component />
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
