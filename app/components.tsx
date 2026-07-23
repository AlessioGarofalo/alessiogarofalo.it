import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
} from "lucide-react";
import { Project, socialLinks } from "./site-data";

export function Header({ dark = false }: { dark?: boolean }) {
  return (
    <header className={`site-nav ${dark ? "site-nav--dark" : ""}`}>
      <Link className="wordmark" href="/" aria-label="Alessio Garofalo home">
        <span>AG</span>
        <strong>Alessio Garofalo</strong>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/experience">Experience</Link>
        <Link href="/#work">Selected work</Link>
        <Link href="/art-store">Art</Link>
        <Link className="nav-store" href="/dragon-ball-store">
          Card store <span>↗</span>
        </Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <details className="mobile-menu">
        <summary aria-label="Open navigation">
          <Menu size={23} />
        </summary>
        <nav aria-label="Mobile navigation">
          <Link href="/">Home</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/#work">Selected work</Link>
          <Link href="/art-store">Art gallery & store</Link>
          <Link href="/dragon-ball-store">Dragon Ball store</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </details>
    </header>
  );
}

export function SocialLinks({ light = false }: { light?: boolean }) {
  const links = [
    {
      label: "Instagram",
      href: socialLinks.instagram,
      icon: <Instagram size={18} strokeWidth={1.7} />,
    },
    {
      label: "LinkedIn",
      href: socialLinks.linkedin,
      icon: <Linkedin size={18} strokeWidth={1.7} />,
    },
    {
      label: "Facebook",
      href: socialLinks.facebook,
      icon: <Facebook size={18} strokeWidth={1.7} />,
    },
    {
      label: "Email",
      href: socialLinks.email,
      icon: <Mail size={18} strokeWidth={1.7} />,
    },
  ];

  return (
    <div className={`social-icons ${light ? "social-icons--light" : ""}`}>
      {links.map((item) => (
        <a
          href={item.href}
          target={item.href.startsWith("http") ? "_blank" : undefined}
          rel={item.href.startsWith("http") ? "noreferrer" : undefined}
          aria-label={item.label}
          title={item.label}
          key={item.label}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <p className="eyebrow light">Start a conversation</p>
        <Link className="footer-email" href="/contact">
          Let&apos;s make something happen
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className="footer-bottom">
        <Link className="wordmark wordmark--light" href="/">
          <span>AG</span>
          <strong>Alessio Garofalo</strong>
        </Link>
        <SocialLinks light />
        <p>Creative entrepreneur · © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

export function TextLink({
  href,
  children,
  external = false,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  light?: boolean;
}) {
  return (
    <Link
      className={`text-link ${light ? "text-link--light" : ""}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <span>{children}</span>
      {external ? (
        <ArrowUpRight size={18} aria-hidden="true" />
      ) : (
        <ArrowRight size={18} aria-hidden="true" />
      )}
    </Link>
  );
}

export function PageHero({
  kicker,
  title,
  intro,
  dark = false,
}: {
  kicker: string;
  title: string;
  intro: string;
  dark?: boolean;
}) {
  return (
    <section className={`page-hero ${dark ? "page-hero--dark" : ""}`}>
      <p className={`eyebrow ${dark ? "light" : ""}`}>{kicker}</p>
      <h1>{title}</h1>
      <p className="page-hero__intro">{intro}</p>
    </section>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <main style={{ "--project-accent": project.accent } as React.CSSProperties}>
      <Header />
      <section className="project-hero">
        <div className="project-hero__copy">
          <Link className="back-link" href="/#work">
            <ArrowLeft size={16} /> Selected work
          </Link>
          <p className="eyebrow">{project.kicker}</p>
          <h1>{project.title}</h1>
          <p className="project-quote">{project.quote}</p>
        </div>
        <div className="project-hero__image">
          <img src={project.heroImage} alt={`${project.title} project`} />
          <span>{project.role}</span>
        </div>
      </section>

      <section className="project-summary">
        <div>
          <p className="eyebrow">Overview</p>
          <p className="project-lead">{project.summary}</p>
        </div>
        {project.logo && (
          <div className="project-logo">
            <img src={project.logo} alt={`${project.title} logo`} />
          </div>
        )}
      </section>

      <section className="project-scope">
        <p className="eyebrow light">My contribution</p>
        <div className="scope-grid">
          {project.scope.map((item, index) => (
            <div key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="project-story">
        {project.body.map((section) => (
          <article key={section.title}>
            <h2>{section.title}</h2>
            <div>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
        {project.external && (
          <TextLink href={project.external.href} external>
            {project.external.label}
          </TextLink>
        )}
      </section>

      {project.gallery.length > 0 && (
        <section className="project-gallery" aria-label={`${project.title} gallery`}>
          {project.gallery.map((image, index) => (
            <figure key={image}>
              <img
                src={image}
                alt={`${project.title} project view ${index + 1}`}
                loading="lazy"
              />
              <figcaption>{String(index + 1).padStart(2, "0")}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <section className="next-project">
        <Sparkles size={24} />
        <p>Ideas need courage, structure and a little bit of beautiful chaos.</p>
        <TextLink href="/contact">Work with me</TextLink>
      </section>
      <Footer />
    </main>
  );
}
