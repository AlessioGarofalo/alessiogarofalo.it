import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Footer, Header, PageHero, TextLink } from "../components";

const timeline = [
  {
    period: "2021 —",
    company: "NEOM",
    role: "Director of Technology · CIO · CTO",
    description:
      "Technology strategy, architecture and digital systems for an integrated industrial city, supply chain and manufacturing ecosystem.",
    href: "/portfolio/neom",
  },
  {
    period: "2016 — 2020",
    company: "Amazon",
    role: "Technology, supply chain & operations leadership",
    description:
      "Last-mile technology in Japan, supply-chain optimisation, fulfilment-centre operations and European launch programmes.",
    href: "/portfolio/amazon",
  },
  {
    period: "Venture",
    company: "Bankube",
    role: "Creator, Founder & COO",
    description:
      "A millennial financial platform bringing together saving, investing, cashback and community services.",
    href: "/portfolio/bankube",
  },
  {
    period: "Military career",
    company: "Italian Army",
    role: "Commander · Senior IT Manager · CISO",
    description:
      "Command, secure communications and multinational operations across Italy, Kosovo and Afghanistan.",
    href: "/portfolio/esercito",
  },
];

export default function ExperiencePage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Experience"
        title="Leadership with imagination."
        intro="From military command to global technology, I have spent my career making complex systems work — and making them better."
      />

      <section className="timeline">
        {timeline.map((item) => (
          <Link className="timeline-row" href={item.href} key={item.company}>
            <span className="timeline-period">{item.period}</span>
            <div>
              <h2>{item.company}</h2>
              <h3>{item.role}</h3>
            </div>
            <p>{item.description}</p>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </section>

      <section className="experience-details">
        <article>
          <p className="eyebrow">Education</p>
          <h2>Learn broadly.<br />Think independently.</h2>
          <ul>
            <li>
              <strong>Executive MBA</strong>
              <span>MIP Business School</span>
            </li>
            <li>
              <strong>Master’s in Strategic Science of Communication</strong>
              <span>Università di Torino</span>
            </li>
            <li>
              <strong>Bachelor’s in Strategic and Military Science</strong>
              <span>Università di Modena e Reggio Emilia</span>
            </li>
          </ul>
        </article>
        <article className="skills-panel">
          <p className="eyebrow light">Areas of expertise</p>
          <div className="skills-cloud">
            {[
              "Technology",
              "Product",
              "Software",
              "Supply chain",
              "Logistics",
              "Information security",
              "Operations",
              "Defence",
              "Strategy",
              "Creative thinking",
              "Business intelligence",
              "Machine learning",
              "Behaviour analysis",
            ].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </article>
      </section>

      <section className="cv-banner">
        <div>
          <p className="eyebrow">The complete version</p>
          <h2>Want the formal résumé?</h2>
        </div>
        <TextLink
          href="https://alessiogarofalo.weebly.com/uploads/4/5/6/9/45699505/cv_alessio_garofalo.pdf"
          external
        >
          Download my CV
        </TextLink>
      </section>
      <Footer />
    </main>
  );
}
