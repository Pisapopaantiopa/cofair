import { createFileRoute } from "@tanstack/react-router";
import heroEspresso from "@/assets/hero-espresso.jpg";
import interior from "@/assets/interior.jpg";
import pastry from "@/assets/pastry.jpg";
import beans from "@/assets/beans.jpg";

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

const MENU = [
  {
    section: "Espresso bar",
    items: [
      { name: "Эспрессо", note: "Двойной, плотный шот", price: "150" },
      { name: "Американо", note: "Эспрессо + горячая вода", price: "180" },
      { name: "Капучино", note: "Молочная пенка, какао по желанию", price: "260" },
      { name: "Латте", note: "Мягко, на цельном или растительном", price: "280" },
      { name: "Флэт-уайт", note: "Концентрированный, шёлковая пенка", price: "290" },
      { name: "Раф", note: "Сливочный, с ванилью", price: "320" },
    ],
  },
  {
    section: "Альтернатива",
    items: [
      { name: "Фильтр", note: "Сезонное зерно, V60", price: "260" },
      { name: "Колд брю", note: "Холодное заваривание, 16 часов", price: "290" },
    ],
  },
  {
    section: "Сезонное",
    items: [
      { name: "Матча латте", note: "Японская церемониальная матча", price: "340" },
      { name: "Какао", note: "На тёмном шоколаде", price: "280" },
    ],
  },
  {
    section: "Выпечка",
    items: [
      { name: "Круассан", note: "Сливочное масло, 72 слоя", price: "220" },
      { name: "Синнабон", note: "Корица, крем-чиз", price: "320" },
      { name: "Банановый хлеб", note: "С грецким орехом", price: "240" },
    ],
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Nav />
      <Hero />
      <About />
      <Menu />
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
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.1fr] md:items-center md:py-28">
        <img
          src={interior}
          alt="Интерьер кофейни CofAir"
          loading="lazy"
          width={1536}
          height={1024}
          className="aspect-[4/3] w-full rounded-3xl object-cover"
        />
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
  return (
    <section id="menu" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">Меню</p>
          <h2 className="font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Что мы наливаем
          </h2>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground">
          Цены ориентировочные — актуальные узнавайте на месте. Молоко на выбор:
          цельное, овсяное, миндальное.
        </p>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        {MENU.map((group) => (
          <div key={group.section} className="rounded-3xl border border-border bg-card p-7 sm:p-9">
            <h3 className="mb-6 flex items-baseline justify-between gap-4 border-b border-border pb-4 font-display text-2xl text-foreground">
              {group.section}
              <span className="text-xs uppercase tracking-widest text-muted-foreground">₽</span>
            </h3>
            <ul className="space-y-5">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-baseline gap-4">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.note}</p>
                  </div>
                  <span className="font-display text-lg text-primary">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-2">
        <img
          src={pastry}
          alt="Кофе и круассан"
          loading="lazy"
          width={1024}
          height={1280}
          className="aspect-[4/5] w-full rounded-3xl object-cover"
        />
        <img
          src={beans}
          alt="Свежеобжаренное кофейное зерно"
          loading="lazy"
          width={1280}
          height={1024}
          className="aspect-[4/5] w-full rounded-3xl object-cover"
        />
      </div>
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
            <dd className="mt-3 font-display text-2xl">
              <a href="tel:+79663101864" className="hover:text-accent">
                +7 966 310-18-64
              </a>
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
