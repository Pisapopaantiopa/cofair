import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import heroEspresso from "@/assets/hero-espresso.jpg";
import cofairCup from "@/assets/cofair-cup.jpg.asset.json";
import cofairCounter from "@/assets/cofair-counter.jpg.asset.json";
import cofairSalad from "@/assets/cofair-salad.jpg.asset.json";
import syrniki from "@/assets/syrniki.jpg.asset.json";
import pastryTwist from "@/assets/pastry-twist.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CofAir — кофейня на Воздвиженке, Москва" },
      {
        name: "description",
        content:
          "CofAir — небольшая кофейня в центре Москвы на Воздвиженке, 9. Эспрессо, фильтр, выпечка. Ежедневно с 07:00 до 22:00.",
      },
      { property: "og:title", content: "CofAir — кофейня на Воздвиженке" },
      {
        property: "og:description",
        content: "Кофе и выпечка в центре Москвы. Ежедневно 07:00–22:00.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CafeOrCoffeeShop",
          name: "CofAir",
          image: "/og.jpg",
          address: {
            "@type": "PostalAddress",
            streetAddress: "ул. Воздвиженка, 9",
            addressLocality: "Москва",
            addressCountry: "RU",
          },
          telephone: "+7 966 310-18-64",
          openingHours: "Mo-Su 07:00-22:00",
          priceRange: "₽₽",
        }),
      },
    ],
  }),
  component: Landing,
});

type Category = "Кофе" | "Альтернатива" | "Сезонное" | "Десерты";

type MenuItem = {
  name: string;
  price: number;
  category: Category;
};

const MENU_ITEMS: MenuItem[] = [
  { name: "Эспрессо", price: 150, category: "Кофе" },
  { name: "Американо", price: 180, category: "Кофе" },
  { name: "Капучино", price: 260, category: "Кофе" },
  { name: "Латте", price: 280, category: "Кофе" },
  { name: "Флэт-уайт", price: 290, category: "Кофе" },
  { name: "Раф", price: 320, category: "Кофе" },
  { name: "Мокко", price: 320, category: "Кофе" },
  { name: "Какао", price: 280, category: "Кофе" },
  { name: "Фильтр V60", price: 260, category: "Альтернатива" },
  { name: "Колд брю", price: 290, category: "Альтернатива" },
  { name: "Лимонад", price: 290, category: "Альтернатива" },
  { name: "Чай в чайнике", price: 380, category: "Альтернатива" },
  { name: "Матча латте", price: 340, category: "Сезонное" },
  { name: "Раф лавандовый", price: 350, category: "Сезонное" },
  { name: "Тыквенный латте", price: 340, category: "Сезонное" },
  { name: "Облепиховый чай", price: 320, category: "Сезонное" },
  { name: "Круассан", price: 220, category: "Десерты" },
  { name: "Синнабон", price: 320, category: "Десерты" },
  { name: "Банановый хлеб", price: 240, category: "Десерты" },
  { name: "Сырники", price: 360, category: "Десерты" },
  { name: "Слойка с шоколадом", price: 260, category: "Десерты" },
  { name: "Чизкейк", price: 340, category: "Десерты" },
  { name: "Наполеон", price: 320, category: "Десерты" },
  { name: "Медовик", price: 320, category: "Десерты" },
  { name: "Печенье", price: 140, category: "Десерты" },
];

const CATEGORIES: ("Все" | Category)[] = ["Все", "Кофе", "Альтернатива", "Сезонное", "Десерты"];

function Landing() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Nav />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Visit />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="font-display text-2xl tracking-tight text-foreground">
          CofAir<span className="text-primary">.</span>
        </a>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#about" className="hover:text-foreground">О нас</a>
          <a href="#menu" className="hover:text-foreground">Меню</a>
          <a href="#visit" className="hover:text-foreground">Где найти</a>
        </nav>
        <a
          href="tel:+79663101864"
          className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary-foreground transition hover:bg-primary/90 sm:text-sm"
        >
          Позвонить
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-12 sm:px-8 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-16 md:pb-28 md:pt-20">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span className="h-px w-8 bg-primary" />
            Москва · Воздвиженка, 9
          </p>
          <h1 className="font-display text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Кофе на Воздвиженке <em className="text-primary">с семи утра</em>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Маленькая кофейня в шаге от Арбатских ворот. Свежая обжарка, выпечка из печи,
            тихий уголок, чтобы начать день правильно.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Посмотреть меню
            </a>
            <a
              href="https://yandex.ru/maps/org/cofair/142870449106/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-border bg-transparent px-6 py-3 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              Как добраться →
            </a>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border/60 pt-8 text-sm">
            <div>
              <dt className="text-muted-foreground">Рейтинг</dt>
              <dd className="mt-1 font-display text-2xl text-foreground">4,8</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Оценок</dt>
              <dd className="mt-1 font-display text-2xl text-foreground">390+</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Открыто</dt>
              <dd className="mt-1 font-display text-2xl text-foreground">7–22</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-accent/30 blur-3xl" />
          <img
            src={heroEspresso}
            alt="Чашка эспрессо в утреннем свете"
            width={1080}
            height={1620}
            className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-2xl shadow-primary/20"
          />
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-xl sm:block">
            <p className="font-display text-lg text-foreground">«Хорошее место 2026»</p>
            <p className="text-xs text-muted-foreground">награда Яндекс.Карт</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">О кофейне</p>
          <h2 className="font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Тихое утро в самом центре Москвы
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            CofAir — это камерное место на первом этаже старого дома на Воздвиженке.
            Здесь нет суеты сетевых кофеен: мы готовим вручную, варим на свежеобжаренном
            зерне и знаем гостей по именам.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Заходите за чашкой эспрессо по дороге к Кремлю или останьтесь поработать
            с фильтром у окна. Утро здесь начинается в семь — а вечером свет становится
            особенно медовым.
          </p>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("Все");
  const [cart, setCart] = useState<Record<string, number>>({});

  const items = useMemo(
    () => (active === "Все" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === active)),
    [active],
  );

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const addToCart = (name: string) =>
    setCart((c) => ({ ...c, [name]: (c[name] ?? 0) + 1 }));

  return (
    <section id="menu" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">Меню</p>
          <h2 className="font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Что мы наливаем и печём
          </h2>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground">
          Цены ориентировочные — актуальные узнавайте на месте. Молоко на выбор:
          цельное, овсяное, миндальное.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = cat === active;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={
                "rounded-full border px-4 py-2 text-sm transition " +
                (isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-transparent text-muted-foreground hover:border-primary/40 hover:text-foreground")
              }
              aria-pressed={isActive}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const count = cart[item.name] ?? 0;
          return (
            <article
              key={item.name}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              <div>
                <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-primary/80">
                  {item.category}
                </p>
                <h3 className="font-display text-2xl leading-tight text-foreground">
                  {item.name}
                </h3>
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="font-display text-2xl text-foreground">
                  {item.price} <span className="text-base text-muted-foreground">₽</span>
                </span>
                <button
                  type="button"
                  onClick={() => addToCart(item.name)}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary-foreground transition hover:bg-primary/90"
                >
                  {count > 0 ? `В заказе · ${count}` : "Заказать"}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {items.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">
          В этой категории пока пусто.
        </p>
      )}

      {totalCount > 0 && (
        <div className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-md items-center justify-between gap-4 rounded-full border border-border bg-card/95 px-5 py-3 shadow-2xl backdrop-blur sm:inset-x-auto sm:right-6 sm:left-auto">
          <span className="text-sm text-foreground">
            В заказе: <strong>{totalCount}</strong>{" "}
            {totalCount === 1 ? "позиция" : "позиций"}
          </span>
          <a
            href="tel:+79663101864"
            className="rounded-full bg-primary px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
          >
            Оформить
          </a>
        </div>
      )}
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">Где найти</p>
          <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            Москва, Воздвиженка, 9
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-background/70">
            Первый этаж, рядом с аптекой «Ригла». Две минуты пешком от метро
            Библиотека им. Ленина, четыре — от Арбатской.
          </p>
          <a
            href="https://yandex.ru/maps/org/cofair/142870449106/"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-foreground transition hover:bg-accent/90"
          >
            Открыть на Яндекс.Картах →
          </a>
        </div>
        <dl className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-background/15 p-6">
            <dt className="text-xs uppercase tracking-widest text-background/50">Часы</dt>
            <dd className="mt-3 font-display text-3xl">07:00 — 22:00</dd>
            <p className="mt-2 text-sm text-background/60">Ежедневно, без выходных</p>
          </div>
          <div className="rounded-2xl border border-background/15 p-6">
            <dt className="text-xs uppercase tracking-widest text-background/50">Телефон</dt>
            <dd className="mt-3 font-display text-2xl space-y-1">
              <div>
                <a href="tel:+79663101864" className="hover:text-accent">
                  +7 966 310-18-64
                </a>
              </div>
              <div>
                <a href="tel:+79164670247" className="hover:text-accent">
                  +7 916 467-02-47
                </a>
              </div>
            </dd>
            <p className="mt-2 text-sm text-background/60">Заказ и бронь стола</p>
          </div>
          <div className="rounded-2xl border border-background/15 p-6 sm:col-span-2">
            <dt className="text-xs uppercase tracking-widest text-background/50">Метро</dt>
            <dd className="mt-3 font-display text-2xl">
              Библиотека им. Ленина · Арбатская
            </dd>
            <p className="mt-2 text-sm text-background/60">2–4 минуты пешком</p>
          </div>
        </dl>
      </div>
    </section>
  );
}

function Gallery() {
  const photos = [
    { src: cofairCup.url, alt: "Фирменный стакан CofAir с капучино", className: "aspect-[3/4]" },
    { src: cofairCounter.url, alt: "Витрина с выпечкой и пончиками в кофейне CofAir", className: "aspect-[4/5] md:row-span-2 md:aspect-auto md:h-full" },
    { src: cofairSalad.url, alt: "Куриный салат на вынос", className: "aspect-[3/4]" },
  ];
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="mb-10 max-w-2xl">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">Атмосфера</p>
        <h2 className="font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
          Как у нас
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
        {photos.map((p, i) => (
          <div
            key={i}
            className={
              "overflow-hidden rounded-3xl bg-secondary " +
              (i === 1 ? "md:row-span-2" : "")
            }
          >
            <img
              src={p.src}
              alt={p.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <p className="font-display text-xl text-foreground">
          CofAir<span className="text-primary">.</span>
        </p>
        <p>© {new Date().getFullYear()} CofAir · Москва, Воздвиженка 9</p>
        <p className="text-xs">Неофициальный демо-сайт</p>
      </div>
    </footer>
  );
}
