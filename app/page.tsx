import Link from "next/link";
import { ArrowDown, ArrowUpRight, Instagram, Sparkles } from "lucide-react";
import { Footer, Header, SocialLinks, TextLink } from "./components";
import { projects, socialLinks } from "./site-data";

export default function Home() {
  return (
    <main>
      <Header />

      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">Creative entrepreneur · Strategist · Artist</p>
          <h1>
            I turn ambitious
            <br />
            ideas into <em>reality.</em>
          </h1>
          <p className="home-hero__intro">
            Hi, I&apos;m Alessio Garofalo. I build companies, lead technology,
            shape brands and collect the kind of ideas that refuse to sit still.
          </p>
          <div className="hero-actions">
            <TextLink href="/#work">Explore my work</TextLink>
            <SocialLinks />
          </div>
        </div>
        <div className="home-hero__visual">
          <div className="ink-image" role="img" aria-label="Blue ink cloud">
            <span>Ideas in motion</span>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about">
            <ArrowDown size={20} />
          </a>
        </div>
      </section>

      <section className="home-about" id="about">
        <div className="home-about__portrait">
          <img src="/images/alessio.jpg" alt="Alessio Garofalo" />
          <span>01 / About</span>
        </div>
        <div className="home-about__copy">
          <p className="eyebrow">About myself</p>
          <h2>
            A creative mind with an operator&apos;s instinct and a strategist&apos;s
            appetite for difficult problems.
          </h2>
          <div className="body-columns">
            <p>
              I am the kind of person who looks interesting and weird at the
              same time: emblematic, complex, pragmatic. While many people
              define themselves as subject-matter experts, I prefer the
              Socratic position: I know that I know nothing.
            </p>
            <p>
              Golden Boy, military leader, manager, strategic consultant and
              serial entrepreneur. There is one thing I have always been very
              good at: ideas. Finding them, challenging them and giving them a
              way into the world.
            </p>
          </div>
          <blockquote>“Born to fly, fancy to join?”</blockquote>
          <TextLink href="/experience">Read my story</TextLink>
        </div>
      </section>

      <section className="leadership-feature">
        <div className="leadership-feature__intro">
          <p className="eyebrow light">Now</p>
          <h2>Transform.<br />Advise.<br />Build.</h2>
          <p>
            My current work connects defence transformation, venture capital,
            physical AI and new company creation.
          </p>
          <TextLink href="/experience" light>
            Explore the full experience
          </TextLink>
        </div>
        <div className="leadership-feature__roles">
          {[
            ["STRIKFORNATO", "Chief Transformation Officer", "NATO · Current"],
            ["AGCC", "Board Advisor", "Advanced technology ventures"],
            ["Robot.com", "Board Advisor", "Physical AI & autonomous robotics"],
            ["Rabbit Hole Technologies", "Founder", "Venture studio"],
          ].map(([company, role, context], index) => (
            <Link href="/experience" key={company}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p>{context}</p>
                <h3>{company}</h3>
                <h4>{role}</h4>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="selected-work" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Different worlds.<br />One restless mind.</h2>
          </div>
          <p>
            Technology, hospitality, finance, defence and future cities.
            Each project has its own page right here.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((project, index) => (
            <Link
              className={`work-card work-card--${(index % 3) + 1}`}
              href={`/portfolio/${project.slug}`}
              key={project.slug}
              style={{ "--card-accent": project.accent } as React.CSSProperties}
            >
              <div className="work-card__image">
                <img src={project.heroImage} alt="" />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="work-card__copy">
                <p>{project.kicker}</p>
                <h3>{project.title}</h3>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="experience-strip">
        <div>
          <span>20+</span>
          <p>Years across leadership, operations and technology</p>
        </div>
        <div>
          <span>5</span>
          <p>Countries shaping a global point of view</p>
        </div>
        <div>
          <span>∞</span>
          <p>Ideas still waiting to be made real</p>
        </div>
        <TextLink href="/experience" light>
          Full experience
        </TextLink>
      </section>

      <section className="store-feature">
        <div className="store-feature__visual">
          <div className="feature-card feature-card--one">
            <img
              src="/images/cards/for-sale/02-piccolo-sb02-043-psa10.jpeg"
              alt="Piccolo Ultra Alternate Art PSA 10 card for sale"
            />
          </div>
          <div className="feature-card feature-card--two">
            <img
              src="/images/cards/for-sale/03-energy-marker-e10-psa10.jpeg"
              alt="Championship Energy Marker E-10 PSA 10 card for sale"
            />
          </div>
          <div className="capsule-orbit">
            <span>CC</span>
          </div>
        </div>
        <div className="store-feature__copy">
          <p className="eyebrow light">A collector&apos;s side quest</p>
          <h2>Capsule<br />Capital.</h2>
          <p>
            A dedicated Dragon Ball Super Card Game: Fusion World store.
            Collector-grade cards, honest condition notes and direct,
            human-to-human deals.
          </p>
          <div className="store-feature__actions">
            <TextLink href="/dragon-ball-store" light>
              Enter the card store
            </TextLink>
            <a
              className="icon-label"
              href={socialLinks.capsule}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={18} /> @capsulecapital
            </a>
          </div>
        </div>
      </section>

      <section className="art-feature">
        <div>
          <p className="eyebrow">Art gallery & store</p>
          <h2>Freedom is my muse.</h2>
          <p>
            Thirty-five original paintings. No fixed style, no algorithm, no
            permission asked.
          </p>
          <TextLink href="/art-store">Visit the gallery</TextLink>
        </div>
        <div className="art-feature__images">
          <img src="/images/art/art-29.jpeg" alt="Paradoxctopus by Alessio Garofalo" />
          <img src="/images/art/art-25.jpeg" alt="Nobody by Alessio Garofalo" />
          <span><Sparkles size={18} /> Original works</span>
        </div>
      </section>

      <Footer />
    </main>
  );
}
