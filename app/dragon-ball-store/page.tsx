import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Instagram,
  PackageCheck,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Footer, Header, TextLink } from "../components";
import { cardSelection, socialLinks } from "../site-data";

const officialDatabase =
  "https://www.dbs-cardgame.com/fw/en/cardlist/?search=true&q=&category%5B%5D=&cost_min=0&cost_max=9&power_min=0&power_max=55000&combo_power_min=0&combo_power_max=10000&wild=0";

export default function DragonBallStorePage() {
  return (
    <main className="capsule-site">
      <Header dark />
      <section className="capsule-hero">
        <div className="capsule-hero__copy">
          <p className="capsule-tag">Dragon Ball Super Card Game · Fusion World</p>
          <div className="capsule-brand">
            <span>CC</span>
            <p>Capsule Capital</p>
          </div>
          <h1>Power up<br />your collection.</h1>
          <p className="capsule-intro">
            Collector-to-collector cards, clear condition notes and direct
            deals. No faceless marketplace. No mystery.
          </p>
          <div className="capsule-actions">
            <a className="capsule-button" href="#selection">
              Explore the selection <ArrowDown size={18} />
            </a>
            <a
              className="capsule-social"
              href={socialLinks.capsule}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={18} /> @capsulecapital
            </a>
          </div>
        </div>
        <div className="capsule-hero__cards" aria-label="Featured Dragon Ball cards">
          <div className="floating-card floating-card--one">
            <img
              src="/images/cards/for-sale/02-piccolo-sb02-043-psa10.jpeg"
              alt="Piccolo Ultra Alternate Art PSA 10 card for sale"
            />
          </div>
          <div className="floating-card floating-card--two">
            <img
              src="/images/cards/for-sale/03-energy-marker-e10-psa10.jpeg"
              alt="Championship Energy Marker E-10 PSA 10 card for sale"
            />
          </div>
          <div className="floating-card floating-card--three">
            <img
              src="/images/cards/for-sale/08-energy-marker-e08-psa10.jpeg"
              alt="Championship Energy Marker E-08 PSA 10 card for sale"
            />
          </div>
          <div className="power-disc power-disc--one" />
          <div className="power-disc power-disc--two" />
        </div>
      </section>

      <section className="store-promise">
        <div><ShieldCheck /><span>Condition checked</span></div>
        <div><PackageCheck /><span>Protected shipping</span></div>
        <div><Sparkles /><span>Collector selected</span></div>
        <div><Instagram /><span>Live drops on Instagram</span></div>
      </section>

      <section className="card-catalog" id="selection">
        <div className="catalog-heading">
          <div>
            <p className="capsule-tag dark">Featured selection</p>
            <h2>Cards in focus.</h2>
          </div>
          <p>
            These are photos of the actual cards in my Capsule Capital
            selection. Stock moves quickly, so message me to confirm
            availability, condition and price before purchasing.
          </p>
        </div>
        <div className="catalog-filters" aria-label="Catalog categories">
          <span className="active">All cards</span>
          <span>Fusion World</span>
          <span>Singles</span>
          <span>Collector picks</span>
          <span>Trade welcome</span>
        </div>
        <div className="card-product-grid">
          {cardSelection.map((card, index) => (
            <article className="card-product" key={card.id}>
              <div className="card-product__visual card-product__visual--photo">
                <span className="availability">Check availability</span>
                <a
                  className="card-product__image-link"
                  href={card.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open the full-resolution photo of ${card.name}`}
                >
                  <img
                    src={card.image}
                    alt={`${card.name} ${card.code}, actual card for sale`}
                    loading={index < 3 ? "eager" : "lazy"}
                  />
                </a>
              </div>
              <div className="card-product__copy">
                <div>
                  <p>{card.code}</p>
                  <h3>{card.name}</h3>
                  <span className="product-detail">{card.details}</span>
                </div>
                <a
                  href={`${socialLinks.capsule}?hl=en`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ask about ${card.name}`}
                >
                  <ArrowUpRight />
                </a>
              </div>
              <span className="product-index">{String(index + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>
        <p className="catalog-disclaimer">
          Every listing uses a real photo from this collection. Final
          availability, language, variant, condition and price are confirmed
          directly before every deal.
        </p>
      </section>

      <section className="how-to-buy">
        <div className="how-to-buy__intro">
          <p className="capsule-tag">How it works</p>
          <h2>Three steps.<br />Zero drama.</h2>
        </div>
        <div className="buy-steps">
          {[
            ["01", "Choose", "Pick a card here or send me the exact card code you are hunting."],
            ["02", "Confirm", "Receive current availability, close-up photos, condition and price."],
            ["03", "Collect", "Agree the deal and receive your card carefully protected for shipping."],
          ].map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <Check size={20} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card-tools">
        <div>
          <Search size={27} />
          <p className="capsule-tag dark">Looking for a specific card?</p>
          <h2>Search the complete official database.</h2>
          <p>
            Find the exact code, set and variant, then send it to Capsule
            Capital. I&apos;ll tell you if I have it or can source it.
          </p>
          <TextLink href={officialDatabase} external>
            Open the official card database
          </TextLink>
        </div>
        <div className="card-tools__panel">
          <span>Search by</span>
          <ul>
            <li>Card name & keyword</li>
            <li>Series & rarity</li>
            <li>Colour & card type</li>
            <li>Cost, power & traits</li>
          </ul>
        </div>
      </section>

      <section className="capsule-cta">
        <div className="capsule-brand capsule-brand--small">
          <span>CC</span>
          <p>Capsule Capital</p>
        </div>
        <h2>Ready to trade?</h2>
        <p>Send the card code, your country and whether you want to buy, sell or trade.</p>
        <a
          className="capsule-button capsule-button--light"
          href={socialLinks.capsule}
          target="_blank"
          rel="noreferrer"
        >
          Message @capsulecapital <Instagram size={18} />
        </a>
      </section>
      <Footer />
    </main>
  );
}
