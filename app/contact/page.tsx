import { ArrowUpRight, MapPin } from "lucide-react";
import { Footer, Header, PageHero, SocialLinks } from "../components";
import { socialLinks } from "../site-data";

export default function ContactPage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Contact"
        title="Good ideas begin with a conversation."
        intro="Need a strategic perspective, a creative partner, an honest opinion or simply want to say hello? My inbox is open."
      />
      <section className="contact-grid">
        <a className="contact-email" href={socialLinks.email}>
          <span>Email me</span>
          <strong>alessio.garofalo@icloud.com</strong>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <div className="contact-meta">
          <div>
            <p className="eyebrow">Find me online</p>
            <SocialLinks />
          </div>
          <div>
            <p className="eyebrow">Card enquiries</p>
            <a
              href={socialLinks.capsule}
              target="_blank"
              rel="noreferrer"
            >
              @capsulecapital <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <p className="eyebrow">Based in</p>
            <p className="location"><MapPin size={17} /> Europe · Working globally</p>
          </div>
        </div>
      </section>
      <section className="contact-note">
        <p>
          Write to me if you want to start a business but don&apos;t know where
          to begin, need an honest opinion of your strategy, or have something
          completely unexpected in mind.
        </p>
        <span>Unexpected is usually where the fun starts.</span>
      </section>
      <Footer />
    </main>
  );
}
