import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Footer, Header, PageHero, TextLink } from "../components";

const currentRoles = [
  {
    number: "01",
    company: "STRIKFORNATO",
    role: "Chief Transformation Officer",
    location: "NATO · Portugal · Current",
    description:
      "Leading modernisation, AI adoption, digitalisation and workforce optimisation across complex multi-domain scenarios, with a focus on faster and more agile decision-making.",
    href: "https://www.linkedin.com/posts/theleadersnetworks_chieftransformationofficer-cto-cio-activity-7472601209820962816-sYsP",
  },
  {
    number: "02",
    company: "AGCC",
    role: "Board Advisor",
    location: "Venture capital · Dubai",
    description:
      "Advising an international investment and venture-building platform that identifies advanced technologies and helps founders move from innovation to global scale.",
    href: "https://agcc.vc/about",
  },
  {
    number: "03",
    company: "Robot.com",
    role: "Board Advisor",
    location: "Physical AI · Robotics",
    description:
      "Supporting a real-world autonomous robotics company scaling delivery, logistics, inspection, media and humanoid systems across live operating environments.",
    href: "https://www.robot.com/",
  },
  {
    number: "04",
    company: "Rabbit Hole Technologies",
    role: "Founder · Venture Studio",
    location: "Dubai · 2021 to 2026",
    description:
      "A venture studio built to turn imaginative technology concepts into products, including pioneering work across immersive platforms, metaverse, sports technology, no-code and AI.",
    href: "https://www.linkedin.com/posts/alessiogarofalo1985_reflection-milestone-technology-activity-7147907534304055296-bPkM",
  },
];

const timeline = [
  {
    period: "2020 to 2025",
    company: "NEOM / Oxagon",
    role: "Director of Technology · CIO · CTO",
    description:
      "Technology strategy, architecture and digital systems for an integrated industrial city, supply chain and manufacturing ecosystem.",
    href: "/portfolio/neom",
  },
  {
    period: "2016 to 2021",
    company: "Mondéjàvu LTD",
    role: "CEO & Founder",
    description:
      "A location-based social platform that brought memories to life, allowing people to discover multimedia content only when reaching the place where it was created.",
  },
  {
    period: "2016 to 2020",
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
        intro="From military command to global technology, I have spent my career making complex systems work. Then making them better."
      />

      <section className="current-experience">
        <div className="current-experience__heading">
          <p className="eyebrow light">Current work & advisory</p>
          <h2>Transformation at scale.</h2>
          <p>
            Leading change inside NATO while advising ambitious companies
            working across advanced technology, venture building and robotics.
          </p>
        </div>
        <div className="current-role-grid">
          {currentRoles.map((item) => (
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="current-role-card"
              key={item.company}
            >
              <span>{item.number}</span>
              <ArrowUpRight aria-hidden="true" />
              <p>{item.location}</p>
              <h3>{item.company}</h3>
              <h4>{item.role}</h4>
              <div>{item.description}</div>
            </a>
          ))}
        </div>
      </section>

      <section className="career-heading">
        <p className="eyebrow">Previous chapters</p>
        <h2>From founder to global operator.</h2>
      </section>

      <section className="timeline">
        {timeline.map((item) =>
          item.href ? (
            <Link className="timeline-row" href={item.href} key={item.company}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <h2>{item.company}</h2>
                <h3>{item.role}</h3>
              </div>
              <p>{item.description}</p>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ) : (
            <article className="timeline-row timeline-row--static" key={item.company}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <h2>{item.company}</h2>
                <h3>{item.role}</h3>
              </div>
              <p>{item.description}</p>
            </article>
          ),
        )}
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
              <strong>Master&apos;s in Strategic Science of Communication</strong>
              <span>Università di Torino</span>
            </li>
            <li>
              <strong>Bachelor&apos;s in Strategic and Military Science</strong>
              <span>Università di Modena e Reggio Emilia</span>
            </li>
          </ul>
        </article>
        <article className="skills-panel">
          <p className="eyebrow light">Areas of expertise</p>
          <div className="skills-cloud">
            {[
              "Transformation",
              "Artificial intelligence",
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
              "Venture building",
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
