"use client";

import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  game: "Pokémon" | "One Piece" | "Magic" | "Accessories";
  type: string;
  price: number;
  tag: string;
  tone: string;
  mark: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Scarlet & Violet 151",
    game: "Pokémon",
    type: "Booster bundle · EN",
    price: 54.9,
    tag: "Collector pick",
    tone: "coral",
    mark: "151",
  },
  {
    id: 2,
    name: "OP-11 A Fist of Divine Speed",
    game: "One Piece",
    type: "Booster pack · EN",
    price: 5.9,
    tag: "New drop",
    tone: "ocean",
    mark: "OP",
  },
  {
    id: 3,
    name: "Final Fantasy",
    game: "Magic",
    type: "Play booster · EN",
    price: 6.5,
    tag: "Hot",
    tone: "violet",
    mark: "FF",
  },
  {
    id: 4,
    name: "Prismatic Evolutions",
    game: "Pokémon",
    type: "Elite Trainer Box · EN",
    price: 89.9,
    tag: "Limited",
    tone: "lime",
    mark: "PE",
  },
  {
    id: 5,
    name: "Gear 5 ST-21",
    game: "One Piece",
    type: "Starter deck · EN",
    price: 18,
    tag: "Play ready",
    tone: "sun",
    mark: "05",
  },
  {
    id: 6,
    name: "12-Pocket Zip Binder",
    game: "Accessories",
    type: "480 side-loading pockets",
    price: 29.9,
    tag: "Essential",
    tone: "ink",
    mark: "12",
  },
];

const filters = ["All", "Pokémon", "One Piece", "Magic", "Accessories"] as const;

const euro = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
});

export default function Home() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts = useMemo(
    () =>
      activeFilter === "All"
        ? products
        : products.filter((product) => product.game === activeFilter),
    [activeFilter],
  );

  const cartLines = products
    .filter((product) => cart[product.id])
    .map((product) => ({ ...product, quantity: cart[product.id] }));

  const cartCount = cartLines.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartLines.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  function addToCart(id: number) {
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
    setCartOpen(true);
  }

  function updateQuantity(id: number, delta: number) {
    setCart((current) => {
      const nextQuantity = (current[id] ?? 0) + delta;
      const next = { ...current };
      if (nextQuantity <= 0) delete next[id];
      else next[id] = nextQuantity;
      return next;
    });
  }

  function requestOrder() {
    const lines = cartLines
      .map(
        (item) =>
          `${item.quantity} × ${item.name} — ${euro.format(item.price * item.quantity)}`,
      )
      .join("\n");
    const body = encodeURIComponent(
      `Hi Alessio,\n\nI'd like to check availability for:\n\n${lines}\n\nEstimated total: ${euro.format(cartTotal)}\n\nPlease let me know the next steps. Thank you!`,
    );
    window.location.href = `mailto:alessio.garofalo@icloud.com?subject=TCG order request&body=${body}`;
  }

  return (
    <main>
      <div className="ticker" aria-label="Store announcement">
        <span>Independent TCG storefront</span>
        <span>•</span>
        <span>Curated drops</span>
        <span>•</span>
        <span>Collector-first</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Alessio Garofalo home">
          <span className="brand-mark">AG</span>
          <span>
            ALESSIO
            <br />
            GAROFALO
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#art">Art</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="cart-button"
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart with ${cartCount} items`}
        >
          CART <span>{String(cartCount).padStart(2, "0")}</span>
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Creative entrepreneur / collector / artist</p>
          <h1>
            CARDS.
            <br />
            ART.
            <br />
            <span>IDEAS.</span>
          </h1>
          <div className="hero-bottom">
            <p>
              A collector&apos;s shop and creative studio by Alessio Garofalo.
              Find the next card for your binder — and the idea behind the
              person curating it.
            </p>
            <a className="button button-dark" href="#shop">
              Explore the drop <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Abstract stack of trading cards">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="display-card card-back">
            <span>AG / 001</span>
            <b>COLLECT<br />DIFFERENT.</b>
          </div>
          <div className="display-card card-front">
            <div className="card-shine" />
            <span className="card-index">01</span>
            <div className="card-symbol">A</div>
            <div className="card-title">
              DREAM
              <br />
              WEAVER
            </div>
            <small>CREATIVE / RARE</small>
          </div>
          <div className="hero-sticker">
            NEW
            <br />
            DROP
          </div>
        </div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The TCG shop / preview catalog</p>
            <h2>FIND YOUR<br />NEXT PULL.</h2>
          </div>
          <p className="section-intro">
            Sealed products, decks and collector essentials — selected for
            players who care about the story as much as the rarity.
          </p>
        </div>

        <div className="filter-row" aria-label="Filter products by game">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {visibleProducts.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className={`product-art tone-${product.tone}`}>
                <span className="product-tag">{product.tag}</span>
                <span className="product-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="pack">
                  <span>{product.game}</span>
                  <strong>{product.mark}</strong>
                  <small>ALESSIO SELECTS</small>
                </div>
              </div>
              <div className="product-info">
                <div>
                  <p>{product.game} / {product.type}</p>
                  <h3>{product.name}</h3>
                </div>
                <div className="product-buy">
                  <strong>{euro.format(product.price)}</strong>
                  <button
                    type="button"
                    onClick={() => addToCart(product.id)}
                    aria-label={`Add ${product.name} to cart`}
                  >
                    ADD <span aria-hidden="true">＋</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="catalog-note">
          Preview inventory — availability and final price are confirmed with
          Alessio before payment.
        </p>
      </section>

      <section className="manifesto">
        <p className="eyebrow">Why collect here</p>
        <div className="manifesto-line">
          <span>01</span>
          <h3>CONDITION, CLEARLY.</h3>
          <p>Every item described honestly, with collector-level attention.</p>
        </div>
        <div className="manifesto-line">
          <span>02</span>
          <h3>CURATED, NOT CROWDED.</h3>
          <p>A focused selection of products worth opening, playing or keeping.</p>
        </div>
        <div className="manifesto-line">
          <span>03</span>
          <h3>HUMAN SUPPORT.</h3>
          <p>Questions answered by a collector — not a faceless marketplace.</p>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="portrait-wrap">
          <img src="/images/alessio.jpg" alt="Portrait of Alessio Garofalo" />
          <div className="portrait-label">
            <span>Alessio Garofalo</span>
            <span>Creative entrepreneur</span>
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow">The person behind the cards</p>
          <h2>I BUILD<br />WHAT I WISH<br />EXISTED.</h2>
          <p className="lead">
            I&apos;m Alessio — strategist, builder, collector and artist. My
            career has crossed technology, operations, defence, product
            development and entrepreneurship.
          </p>
          <p>
            The common thread is ideas: spotting patterns, connecting unlikely
            worlds and turning them into things people can use. This shop is
            another expression of that instinct — a place where collecting
            feels personal again.
          </p>
          <div className="about-facts">
            <div>
              <span>Education</span>
              <p>Executive MBA · Strategic Communication · Military Science</p>
            </div>
            <div>
              <span>Languages</span>
              <p>English · Italian · Spanish · Basic Japanese</p>
            </div>
            <div>
              <span>Also</span>
              <p>Snowboarder · Judoka · Painter · Serial entrepreneur</p>
            </div>
          </div>
          <a
            className="text-link"
            href="http://alessiogarofalo.weebly.com/uploads/4/5/6/9/45699505/cv_alessio_garofalo.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View my full CV <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="art-section" id="art">
        <div className="section-heading light">
          <div>
            <p className="eyebrow">Original art / from the archive</p>
            <h2>FREEDOM<br />IS THE MUSE.</h2>
          </div>
          <p className="section-intro">
            I don&apos;t follow a single style. I paint because it makes me feel
            free. Each work is original, tactile and singular.
          </p>
        </div>
        <div className="art-grid">
          <article>
            <div className="art-image">
              <img src="/images/koi.jpeg" alt="Koi, an original painting by Alessio Garofalo" />
            </div>
            <div className="art-caption">
              <h3>Koi</h3>
              <span>Acrylic on canvas · 30 × 30 cm · 2019</span>
            </div>
          </article>
          <article>
            <div className="art-image">
              <img src="/images/nobody.jpeg" alt="Nobody, an original painting by Alessio Garofalo" />
            </div>
            <div className="art-caption">
              <h3>Nobody</h3>
              <span>Acrylic on canvas · 100 × 75 cm · 2018</span>
            </div>
          </article>
          <article>
            <div className="art-image">
              <img
                src="/images/paradoxctopus.jpeg"
                alt="Paradoxctopus, an original painting by Alessio Garofalo"
              />
            </div>
            <div className="art-caption">
              <h3>Paradoxctopus</h3>
              <span>Acrylic & clay · 30 × 30 cm · 2018</span>
            </div>
          </article>
        </div>
        <a className="button button-light" href="mailto:alessio.garofalo@icloud.com?subject=Art enquiry">
          Enquire about art <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer id="contact">
        <div className="footer-top">
          <p className="eyebrow">A good idea starts with hello</p>
          <h2>
            LET&apos;S MAKE
            <br />
            SOMETHING <span>RARE.</span>
          </h2>
          <a
            className="footer-email"
            href="mailto:alessio.garofalo@icloud.com"
          >
            alessio.garofalo@icloud.com <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Alessio Garofalo</p>
          <div>
            <a href="https://www.instagram.com/the_dreams_weaver/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://www.linkedin.com/in/alessiogarofalo1985/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://www.facebook.com/Alessiogarofalo1985" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <div
        className={`cart-overlay ${cartOpen ? "open" : ""}`}
        onClick={() => setCartOpen(false)}
        aria-hidden={!cartOpen}
      />
      <aside
        className={`cart-drawer ${cartOpen ? "open" : ""}`}
        aria-label="Shopping cart"
        aria-hidden={!cartOpen}
      >
        <div className="cart-header">
          <div>
            <p className="eyebrow">Your selection</p>
            <h2>CART / {String(cartCount).padStart(2, "0")}</h2>
          </div>
          <button
            className="close-cart"
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>
        <div className="cart-lines">
          {cartLines.length === 0 ? (
            <div className="empty-cart">
              <span>◇</span>
              <h3>Nothing here yet.</h3>
              <p>Your next great pull is waiting in the shop.</p>
              <button type="button" onClick={() => setCartOpen(false)}>
                Keep browsing
              </button>
            </div>
          ) : (
            cartLines.map((item) => (
              <div className="cart-line" key={item.id}>
                <div className={`cart-thumb tone-${item.tone}`}>{item.mark}</div>
                <div className="cart-line-info">
                  <p>{item.game}</p>
                  <h3>{item.name}</h3>
                  <div className="quantity">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Remove one ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label={`Add one more ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>
                <strong>{euro.format(item.price * item.quantity)}</strong>
              </div>
            ))
          )}
        </div>
        {cartLines.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Estimated total</span>
              <strong>{euro.format(cartTotal)}</strong>
            </div>
            <p>Availability and delivery are confirmed before payment.</p>
            <button className="request-button" type="button" onClick={requestOrder}>
              Request this order <span aria-hidden="true">↗</span>
            </button>
          </div>
        )}
      </aside>
    </main>
  );
}
