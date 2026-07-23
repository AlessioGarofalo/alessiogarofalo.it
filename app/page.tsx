const portfolio = [
  {
    name: "Le Cinque Vele",
    image: "/images/portfolio-cinque-vele.jpg",
    href: "http://alessiogarofalo.weebly.com/le-cinque-vele.html",
  },
  {
    name: "Bankube",
    image: "/images/portfolio-bankube.jpg",
    href: "http://alessiogarofalo.weebly.com/bankube.html",
  },
  {
    name: "Italian Army",
    image: "/images/portfolio-esercito.png",
    href: "http://alessiogarofalo.weebly.com/esercito.html",
  },
  {
    name: "Giuseppe Porisini",
    image: "/images/portfolio-porisini.jpg",
    href: "http://alessiogarofalo.weebly.com/giuseppe-porisini.html",
  },
  {
    name: "Amazon",
    image: "/images/portfolio-amazon.png",
    href: "http://alessiogarofalo.weebly.com/amazon.html",
  },
  {
    name: "NEOM",
    image: "/images/portfolio-neom.png",
    href: "http://alessiogarofalo.weebly.com/neom.html",
  },
];

const art = [
  {
    title: "Non ci sono decisioni sbagliate",
    details: "40 × 60 cm · Thin canvas · Acrylic · 2018",
    price: "£200",
    image: "/images/art-decisions.jpeg",
  },
  {
    title: "Creation",
    details: "60 × 40 cm · Acrylic on canvas · 2018",
    price: "£250",
    image: "/images/art-creation.jpeg",
  },
  {
    title: "We are all mad here",
    details: "60 × 40 cm · Acrylic on thin canvas · 2018",
    price: "£250",
    image: "/images/art-mad.jpeg",
  },
  {
    title: "Fox",
    details: "30 × 30 cm · Acrylic on canvas · 2018",
    price: "£150",
    image: "/images/art-fox.jpeg",
  },
  {
    title: "Shades of personality",
    details: "75 × 100 cm · Acrylic and masks · 2018",
    price: "£400",
    image: "/images/art-shades.jpeg",
  },
  {
    title: "Koi",
    details: "30 × 30 cm · Acrylic on canvas · 2019",
    price: "£150",
    image: "/images/koi.jpeg",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <header className="site-header">
          <a className="site-title" href="#home">
            ALESSIO GAROFALO
          </a>
          <nav aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#experience">My Experience</a>
            <a href="#cards">Dragon Ball Cards</a>
            <a href="#contact">Contact</a>
            <a href="#art">Art Gallery &amp; Store</a>
          </nav>
        </header>

        <div className="hero-content">
          <h1>
            Hi, I&apos;m <strong>Alessio Garofalo</strong>.
            <br />
            Creative entrepreneur.
          </h1>
        </div>
      </section>

      <section className="content-section about" id="about">
        <div className="two-column">
          <div className="portrait">
            <img src="/images/alessio.jpg" alt="Alessio Garofalo" />
          </div>
          <div className="about-text">
            <h2>About Myself</h2>
            <p>
              I am a creative mind. That kind of person that looks interesting
              and weird at the same time. Emblematic, complex, pragmatic.
            </p>
            <p>
              While the majority of people define themselves as subject-matter
              experts, I prefer the Socratic position: I know that I know
              nothing. But I do it with style, selling myself for more than my
              value. There is only one thing I am very good at: ideas.
            </p>
            <p>
              A Golden Boy, then a Military Leader, a successful Manager, a
              Strategic Consultant and a Serial Entrepreneur.
            </p>
            <p className="signature">Born to fly, fancy to join?</p>

            <div className="social-links" aria-label="Social profiles">
              <span>My Social</span>
              <a
                href="https://www.facebook.com/Alessiogarofalo1985"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/the_dreams_weaver/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/alessiogarofalo1985/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a href="mailto:alessio.garofalo@icloud.com">Mail</a>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section portfolio">
        <div className="section-title">
          <h2>My Portfolio.</h2>
          <span />
        </div>
        <div className="portfolio-grid">
          {portfolio.map((item) => (
            <a
              className="portfolio-item"
              href={item.href}
              target="_blank"
              rel="noreferrer"
              key={item.name}
              aria-label={`View ${item.name}`}
            >
              <img src={item.image} alt="" />
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="content-section experience" id="experience">
        <div className="section-title">
          <h2>About Me.</h2>
          <span />
        </div>
        <div className="experience-layout">
          <div className="experience-intro">
            <p>
              A career built across strategy, technology, operations and
              entrepreneurship — always with creative thinking at the centre.
            </p>
            <a
              className="outline-button"
              href="http://alessiogarofalo.weebly.com/uploads/4/5/6/9/45699505/cv_alessio_garofalo.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View my CV
            </a>
          </div>
          <div className="experience-list">
            <article>
              <h3>Education</h3>
              <p>MIP Business School, Executive MBA</p>
              <p>UniTO, Master Degree in Strategic Science of Communication</p>
              <p>UniMORE, Bachelor Degree in Strategic and Military Science</p>
            </article>
            <article>
              <h3>Experience / Skills</h3>
              <p>
                Technology, Software Development, Supply Chain, Logistics, IT,
                Information Security, TELCO, Operations, Defence, Product
                Development, Strategy and Creative Thinking.
              </p>
            </article>
            <article>
              <h3>Miscellaneous</h3>
              <p>
                Business Intelligence · Machine Learning · Behaviour Analysis
              </p>
              <p>English, Italian and Spanish speaker · Basic Japanese</p>
              <p>Snowboarder · Judoka</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cards-section" id="cards">
        <div className="cards-inner">
          <div className="cards-heading">
            <div>
              <p className="section-kicker">Dragon Ball Super Card Game</p>
              <h2>Capsule Capital.</h2>
              <p className="cards-lead">
                Dragon Ball cards, from collector to collector. The cards and
                items currently available for sale are published on my
                dedicated Instagram account.
              </p>
            </div>
            <div className="card-stack" aria-label="Abstract Dragon Ball card display">
              <div className="collector-card card-blue">
                <span>DBSCG</span>
                <strong>FW</strong>
                <small>FUSION WORLD</small>
              </div>
              <div className="collector-card card-orange">
                <span>CAPSULE</span>
                <strong>CC</strong>
                <small>COLLECT · TRADE</small>
              </div>
            </div>
          </div>

          <div className="trading-grid">
            <article>
              <span>01</span>
              <h3>Cards for sale</h3>
              <p>
                See the current cards, condition details and sale posts on
                Instagram.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Trade</h3>
              <p>
                Have a Dragon Ball card to exchange? Send the card number,
                condition and photos.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Card database</h3>
              <p>
                Search the official Fusion World catalog by set, rarity, cost,
                power and trait.
              </p>
            </article>
          </div>

          <div className="trading-footer">
            <div className="game-tags">
              <span>Fusion World</span>
              <span>Singles</span>
              <span>Collector cards</span>
              <span>Trades</span>
            </div>
            <div className="card-actions">
              <a
                className="light-button instagram-button"
                href="https://www.instagram.com/capsulecapital/"
                target="_blank"
                rel="noreferrer"
              >
                View @capsulecapital
              </a>
              <a
                className="text-button"
                href="https://www.dbs-cardgame.com/fw/en/cardlist/?search=true&q=&category%5B%5D=&cost_min=0&cost_max=9&power_min=0&power_max=55000&combo_power_min=0&combo_power_max=10000&wild=0"
                target="_blank"
                rel="noreferrer"
              >
                Official card database ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section art-gallery" id="art">
        <div className="gallery-intro">
          <h2>Art Gallery &amp; Store.</h2>
          <p>
            Welcome to my small art gallery. All the pieces showcased here are
            original and unique. I don&apos;t follow any style, and I paint
            because it makes me feel free.
          </p>
          <p className="signature">Freedom is my muse...</p>
        </div>

        <div className="art-grid">
          {art.map((piece) => (
            <article className="art-piece" key={piece.title}>
              <img src={piece.image} alt={`${piece.title}, painting by Alessio Garofalo`} />
              <div>
                <h3>{piece.title}</h3>
                <p>{piece.details}</p>
                <strong>{piece.price}</strong>
              </div>
            </article>
          ))}
        </div>

        <div className="centered-action">
          <a
            className="outline-button"
            href="mailto:alessio.garofalo@icloud.com?subject=Art enquiry"
          >
            Contact to buy
          </a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <h2>Get In Touch.</h2>
        <p>
          Write me a message if you need advice, want to start a business but
          don&apos;t know where to begin, want an honest opinion of your
          business, or for anything else that pops into your head.
        </p>
        <a href="mailto:alessio.garofalo@icloud.com">Contact me</a>
      </section>

      <footer>
        <a href="#home">ALESSIO GAROFALO</a>
        <p>Creative entrepreneur.</p>
        <p>© {new Date().getFullYear()} Alessio Garofalo</p>
      </footer>
    </main>
  );
}
