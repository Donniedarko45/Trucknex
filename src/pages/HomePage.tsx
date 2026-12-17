import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "../components/Icons";
import ServiceGrid from "../components/ServiceGrid";
import IndiaMap from "../components/IndiaMap";
import {
  ABOUT_CONTENT,
  COMMITMENT_CONTENT,
  CONTACT,
  HERO_CONTENT,
  HOW_IT_WORKS,
  PARTNER_CONTENT,
  PROOF_STATS,
  SERVICE_SHORT,
  SERVICES,
  TRACTION_CONTENT,
  WHATSAPP_LINKS,
  WHY_CHOOSE_ITEMS,
} from "../data/content";

/** The hero intro plays on the first visit of a session only, not on every client-side return. */
let heroIntroPlayed = false;

/** Stagger index for the hero intro (see .reveal in styles.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** "OUR VISION" -> "Our vision". */
const sentence = (text: string) => text.charAt(0) + text.slice(1).toLowerCase();

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function Hero() {
  const [intro] = useState(() => !heroIntroPlayed);
  useEffect(() => {
    heroIntroPlayed = true;
  }, []);

  return (
    <section className="hero" data-intro={intro} aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <img
          src="/images/hero-truck-dusk.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="container hero-body">
        <div className="hero-copy">
          <p className="hero-eyebrow reveal" style={step(0)}>
            {sentence(HERO_CONTENT.eyebrow)}
          </p>
          <h1 id="hero-title" className="hero-title">
            <span className="reveal" style={step(1)}>
              {HERO_CONTENT.headlineLine1}
            </span>{" "}
            <span className="reveal hero-title-accent" style={step(2)}>
              {HERO_CONTENT.headlineAccent}
            </span>
          </h1>
          <p className="hero-lead reveal" style={step(3)}>
            AdBlue, fuel rewards, FASTag, insurance, drivers, truck bodies, fuel
            finance and GPS tracking, through one TRUCKNEX team for truck
            owners, transporters and fleet operators.
          </p>
          <div className="hero-actions reveal" style={step(4)}>
            <a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon size={18} />
              Chat on WhatsApp
            </a>
            <a href="#services" className="btn btn-ghost-light">
              Explore services
            </a>
          </div>
          <p className="hero-call reveal" style={step(5)}>
            Or call <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
          </p>
        </div>
      </div>

      <nav className="hero-rail reveal" style={step(6)} aria-label="Services">
        <div className="container">
          <ul>
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a href={`#${service.id}`}>{SERVICE_SHORT[service.id]}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
}

function Proof() {
  return (
    <section id="progress" className="section surface-paper" aria-labelledby="progress-title">
      <div className="container proof-layout">
        <div className="proof-copy">
          <Eyebrow>Our progress</Eyebrow>
          <h2 id="progress-title">{TRACTION_CONTENT.title}.</h2>
          <p className="section-lead">{TRACTION_CONTENT.subtitle}</p>
          <dl className="proof-stats">
            {PROOF_STATS.map((stat) => (
              <div key={stat.label} className="proof-stat">
                <dt>{stat.label}</dt>
                <dd className="proof-value">{stat.value}</dd>
                <dd className="proof-detail">{stat.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <IndiaMap />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section surface-white" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2 id="services-title">
              Eight essential services. <span className="muted">One platform.</span>
            </h2>
          </div>
          <p className="section-lead">
            Pick what your fleet needs. Every enquiry reaches the same TRUCKNEX
            team on WhatsApp, and we connect you with the right partner.
          </p>
        </div>
        <ServiceGrid />
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="section surface-ink" aria-labelledby="how-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 id="how-title">
              One message. <span className="muted">The right partner.</span>
            </h2>
          </div>
          <div className="how-cta">
            <a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon size={18} />
              Start on WhatsApp
            </a>
          </div>
        </div>
        <ol className="how-steps">
          {HOW_IT_WORKS.map((item, index) => (
            <li key={item.title}>
              <span className="how-step-number" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhyTrucknex() {
  return (
    <section id="why-trucknex" className="section surface-paper" aria-labelledby="why-title">
      <div className="container why-layout">
        <div className="why-head">
          <Eyebrow>Why TRUCKNEX</Eyebrow>
          <h2 id="why-title">
            Everything your trucking business needs,{" "}
            <span className="muted">connected in one place.</span>
          </h2>
          <p className="section-lead">
            Built to simplify daily operations across fuel, tolls, drivers,
            insurance, finance and fleet visibility.
          </p>
        </div>
        <dl className="why-list">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div key={item.title} className="why-row">
              <dt>{item.title}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section surface-white" aria-labelledby="about-title">
      <div className="container about-layout">
        <figure className="about-photo">
          <img
            src="/images/fleet-hub.jpg"
            alt="Commercial trucks parked in a row at a logistics hub at dusk"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="about-copy">
          <Eyebrow>About us</Eyebrow>
          <h2 id="about-title">{ABOUT_CONTENT.title}</h2>
          <div className="about-text">
            {ABOUT_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="vm-grid">
            {[ABOUT_CONTENT.vision, ABOUT_CONTENT.mission].map(({ label, title, text }) => (
              <div key={label} className="vm-item">
                <p className="vm-label">{sentence(label)}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const [statementLead, statementPoint] = COMMITMENT_CONTENT.statement.split(/(?<= lies in) /);

function Commitment() {
  return (
    <section
      id="commitment"
      className="section section-tight surface-paper"
      aria-labelledby="commitment-title"
    >
      <div className="container commitment">
        <Eyebrow>Our commitment</Eyebrow>
        <p id="commitment-title" className="commitment-statement">
          <span className="muted">{statementLead}</span> {statementPoint}
        </p>
        <div className="commitment-foot">
          <p>{COMMITMENT_CONTENT.supporting}</p>
          <ul className="pillars" aria-label={COMMITMENT_CONTENT.focusIntro}>
            {COMMITMENT_CONTENT.pillars.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section id="partner" className="section surface-ink partner" aria-labelledby="partner-title">
      <div className="partner-media" aria-hidden="true">
        <img src="/images/highway-network.jpg" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="container partner-layout">
        <div className="partner-copy">
          <Eyebrow>Partner with us</Eyebrow>
          <h2 id="partner-title">{PARTNER_CONTENT.sectionTitle.replace("!", ".")}</h2>
          <p className="partner-text">{PARTNER_CONTENT.intro}</p>
          <p className="partner-text">{PARTNER_CONTENT.closing}</p>
          <div className="partner-actions">
            <a
              href={WHATSAPP_LINKS.partner}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon size={18} />
              Partner on WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT.email}?subject=TRUCKNEX%20Partnership%20Enquiry`}
              className="btn btn-ghost-light"
            >
              <Mail size={16} aria-hidden="true" />
              Email us
            </a>
          </div>
        </div>

        <div className="partner-panel">
          <div className="partner-panel-head">
            <h3>We invite</h3>
            <span>{PARTNER_CONTENT.tagline}</span>
          </div>
          <ul className="partner-list">
            {PARTNER_CONTENT.invitees.map((category) => (
              <li key={category}>
                <a
                  href={WHATSAPP_LINKS.partnerCategory(category)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="partner-name">{category}</span>
                  <ArrowRight size={16} className="partner-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section id="contact" className="closing" aria-labelledby="closing-title">
      <div className="container closing-layout">
        <div>
          <h2 id="closing-title">{HERO_CONTENT.motto}</h2>
          <p>
            Talk to the TRUCKNEX team about AdBlue, fuel, FASTag, insurance,
            drivers, body building, finance, GPS tracking or partnerships.
          </p>
        </div>
        <div className="closing-actions">
          <a
            href={WHATSAPP_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark btn-lg"
          >
            <WhatsAppIcon size={18} />
            Chat on WhatsApp
          </a>
          <a href={CONTACT.phoneHref} className="btn btn-outline-dark btn-lg">
            <Phone size={16} aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Proof />
      <Services />
      <HowItWorks />
      <WhyTrucknex />
      <About />
      <Commitment />
      <Partners />
      <ClosingCta />
    </main>
  );
}
