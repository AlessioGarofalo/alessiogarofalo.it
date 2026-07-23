import { Footer, Header, PageHero, TextLink } from "../components";
import { artworks } from "../site-data";

export default function ArtStorePage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Art gallery & store"
        title="Freedom is my muse."
        intro="Every piece is an original. I do not follow a single style; I paint because it is the place where rules stop mattering."
      />
      <section className="gallery-toolbar">
        <p>{artworks.length} original works · Acrylic on canvas · 2018 to 2019</p>
        <TextLink href="mailto:alessio.garofalo@icloud.com?subject=Art enquiry">
          Ask about a painting
        </TextLink>
      </section>
      <section className="full-art-grid">
        {artworks.map((artwork, index) => (
          <article className="art-card" key={artwork.title}>
            <div className="art-card__image">
              <img
                src={artwork.image}
                alt={`${artwork.title}, original painting by Alessio Garofalo`}
                loading={index < 6 ? "eager" : "lazy"}
              />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="art-card__copy">
              <div>
                <h2>{artwork.title}</h2>
                <p>{artwork.details}</p>
              </div>
              <strong>{artwork.price}</strong>
            </div>
          </article>
        ))}
      </section>
      <section className="art-purchase">
        <p className="eyebrow light">Collect an original</p>
        <h2>One piece. One owner. No copies.</h2>
        <p>
          Contact me for availability, shipping and additional photographs.
        </p>
        <TextLink
          href="mailto:alessio.garofalo@icloud.com?subject=I am interested in one of your paintings"
          light
        >
          Start an art enquiry
        </TextLink>
      </section>
      <Footer />
    </main>
  );
}
