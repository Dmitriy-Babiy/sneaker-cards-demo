export const sneaker = {
  brand: "Nike",
  name: "Air Max 97 OG",
  price: 14990,
  oldPrice: 18990,
  rating: 4.8,
  reviews: 234,
  colors: [
    { hex: "#E8E8E8", name: "Silver" },
    { hex: "#1A1A1A", name: "Triple Black" },
    { hex: "#D72638", name: "University Red" },
  ],
  sizes: [40, 41, 42, 43, 44, 45],
  image:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80",
  tag: "Новинка",
  description:
    "Силуэт, вдохновлённый скоростными поездами Японии. Полноразмерная воздушная подушка Max Air создаёт ощущение парящей лёгкости на каждом шаге.",
};

export const formatPrice = (n) =>
  new Intl.NumberFormat("ru-RU").format(n) + " ₽";

export const discountPct = (oldP, p) => Math.round((1 - p / oldP) * 100);
