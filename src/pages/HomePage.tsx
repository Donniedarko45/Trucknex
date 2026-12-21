import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Compass,
  CreditCard,
  Droplets,
  Fuel,
  Handshake,
  Landmark,
  Mail,
  MessageSquare,
  Navigation,
  Phone,
  Search,
  ShieldCheck,
  Target,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import { ServiceIcon, WhatsAppIcon, WhyIcon } from "../components/Icons";
import FleetEnquiryBuilder from "../components/FleetEnquiryBuilder";
import IndiaMap from "../components/IndiaMap";
import ServiceGrid from "../components/ServiceGrid";
import {
  ABOUT_CONTENT,
  COMMITMENT_CONTENT,
  CONTACT,
  HERO_CONTENT,
  HOW_IT_WORKS,
  PARTNER_CONTENT,
  PROOF_STATS,
  SERVICE_GROUPS,
  SERVICE_SHORT,
  SERVICES,
  TRACTION_CONTENT,
  WHATSAPP_LINKS,
  WHY_CHOOSE_ITEMS,
} from "../data/content";

/** The hero intro plays on the first visit of a session only, not on every client-side return. */
let heroIntroPlayed = false;

/** Stagger index for the hero intro (see .reveal in sections.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** "OUR VISION" -> "Our vision". */
const sentence = (text: string) =>
  text.charAt(0) + text.slice(1).toLowerCase();

const RUNNING_COST_IDS = new Set<string>(SERVICE_GROUPS[0].serviceIds);

const TRUST_METRICS = [
  { value: PROOF_STATS[0].value, label: "Vehicles" },
  { value: PROOF_STATS[1].value, label: "Transporters" },
  { value: PROOF_STATS[2].value, label: "Core Services" },
] as const;

const HOW_ICONS = [MessageSquare, Handshake, Truck] as const;

const PARTNER_ICONS = [
  Fuel,
  Droplets,
  ShieldCheck,
  CreditCard,
  Navigation,
  Landmark,
  Users,
  Wrench,
] as const;

function Eyebrow({
  children,
  tone = "cyan",
}: {
  children: ReactNode;
  tone?: "cyan" | "solar";
}) {
  return (
    <p className={tone === "solar" ? "eyebrow eyebrow-solar" : "eyebrow"}>
      {children}
    </p>
  );
}

function Hero() {
  const [intro] = useState(() => !heroIntroPlayed);
  const [railScrolledEnd, setRailScrolledEnd] = useState(false);
  const railListRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    heroIntroPlayed = true;
  }, []);

  const syncRailScroll = () => {
    const list = railListRef.current;
    if (!list) return;
    const remaining = list.scrollWidth - list.clientWidth - list.scrollLeft;
    setRailScrolledEnd(remaining <= 10);
  };

  useEffect(() => {
    syncRailScroll();
    window.addEventListener("resize", syncRailScroll);
    return () => window.removeEventListener("resize", syncRailScroll);
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(
      new CustomEvent("trucknex:open-command-palette", {
        detail: { viaKeyboard: false },
      }),
    );
  };

  return (
    <section
      className="hero surface-void"
      data-intro={intro}
      aria-labelledby="hero-title"
    >
      <div className="hero-media" aria-hidden="true">
        <img
          src="/images/hero-truck-dusk.webp"
          srcSet="/images/hero-truck-dusk-sm.webp 720w, /images/hero-truck-dusk.webp 1344w"
          sizes="100vw"
          width={1344}
          height={756}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="container hero-body">
        <div className="hero-copy">
          <p className="hero-eyebrow reveal" style={step(0)}>
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>{HERO_CONTENT.eyebrow}</span>
          </p>

          <h1 id="hero-title" className="hero-title">
            <span className="reveal hero-title-primary" style={step(1)}>
              {HERO_CONTENT.headlineLine1}
            </span>
            <span className="reveal hero-title-accent" style={step(2)}>
              {HERO_CONTENT.headlineAccent}
            </span>
          </h1>

          <p className="hero-lead reveal" style={step(3)}>
            AdBlue, fuel rewards, FASTag, insurance, drivers, truck bodies, fuel
            finance and GPS tracking — through one TRUCKNEX team for truck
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
            <a href="#services" className="btn btn-glass">
              Explore services
            </a>
          </div>

          <div className="hero-utility-row reveal" style={step(5)}>
            <p className="hero-call">
              <span className="hero-call-prefix">Or call</span>
              <a href={CONTACT.phoneHref} className="hero-phone-link">
                <Phone size={15} aria-hidden="true" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </p>

            <button
              type="button"
              className="hero-cmd-trigger"
              onClick={openCommandPalette}
            >
              <Search size={14} aria-hidden="true" />
              <span>Quick jump</span>
              <kbd className="hero-cmd-kbd">⌘K</kbd>
            </button>
          </div>

          <dl
            className="hero-trust reveal"
            style={step(6)}
            aria-label="TRUCKNEX platform scale"
          >
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="hero-trust-item">
                <dt className="hero-trust-label">{metric.label}</dt>
                <dd className="hero-trust-value">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <nav
        className="hero-rail reveal"
        style={step(7)}
        aria-label="Quick jump to services"
        data-scrolled-end={railScrolledEnd ? "true" : undefined}
      >
        <div className="container hero-rail-inner">
          <ul
            ref={railListRef}
            className="hero-rail-list"
            onScroll={syncRailScroll}
          >
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="hero-rail-link"
                  data-accent={
                    RUNNING_COST_IDS.has(service.id) ? "solar" : "cyan"
                  }
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("trucknex:focus-service", {
                        detail: service.id,
                      }),
                    );
                  }}
                >
                  <ServiceIcon name={service.iconName} size={15} />
                  <span>{SERVICE_SHORT[service.id]}</span>
                </a>
              </li>
            ))}
          </ul>
          <span className="hero-rail-cue" aria-hidden="true">
            <ChevronRight size={15} />
          </span>
        </div>
      </nav>
    </section>
  );
}

function Proof() {
  return (
    <section
      id="progress"
      className="section surface-band"
      aria-labelledby="progress-title"
    >
      <div className="container proof-layout">
        <div className="proof-copy">
          <Eyebrow tone="cyan">01 / Our progress</Eyebrow>
          <h2 id="progress-title">{TRACTION_CONTENT.title}.</h2>
          <p className="section-lead">{TRACTION_CONTENT.subtitle}</p>
          <dl className="proof-stats">
            {PROOF_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className="proof-stat-card specular-card"
                data-accent={index === 1 ? "cyan" : "solar"}
              >
                <dt className="proof-stat-head">
                  <span className="proof-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="proof-label">{stat.label}</span>
                </dt>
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
    <section
      id="services"
      className="section surface-void"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow tone="solar">02 / Services</Eyebrow>
            <h2 id="services-title">
              Eight essential services.{" "}
              <span className="muted">One platform.</span>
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
    <section
      id="how-it-works"
      className="section surface-band"
      aria-labelledby="how-title"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow tone="cyan">03 / How it works</Eyebrow>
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
          {HOW_IT_WORKS.map((item, index) => {
            const StepIcon = HOW_ICONS[index] ?? Truck;
            return (
              <li
                key={item.title}
                className="how-card specular-card"
                data-accent={index === 1 ? "cyan" : "solar"}
              >
                <div className="how-card-head">
                  <span className="how-step-pill" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="how-step-icon" aria-hidden="true">
                    <StepIcon size={18} strokeWidth={1.9} />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function WhyTrucknex() {
  return (
    <section
      id="why-trucknex"
      className="section surface-void"
      aria-labelledby="why-title"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow tone="solar">04 / Why TRUCKNEX</Eyebrow>
            <h2 id="why-title">
              Everything your trucking business needs,{" "}
              <span className="muted">connected in one place.</span>
            </h2>
          </div>
          <p className="section-lead">
            Built to simplify daily operations across fuel, tolls, drivers,
            insurance, finance and fleet visibility.
          </p>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_ITEMS.map((item, index) => (
            <article
              key={item.title}
              className="why-card specular-card"
              data-accent={index % 2 === 0 ? "cyan" : "solar"}
            >
              <div className="why-card-top">
                <span className="why-icon-badge" aria-hidden="true">
                  <WhyIcon name={item.iconName} size={20} />
                </span>
                <span className="why-card-meta">
                  {item.number} · {item.tag}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const [statementLead, statementPoint] = COMMITMENT_CONTENT.statement.split(
  /(?<= lies in) /,
);

function About() {
  const visionMission = [
    { ...ABOUT_CONTENT.vision, Icon: Compass, accent: "cyan" as const },
    { ...ABOUT_CONTENT.mission, Icon: Target, accent: "solar" as const },
  ];

  return (
    <section
      id="about"
      className="section surface-band"
      aria-labelledby="about-title"
    >
      <div className="container about-stack">
        <div className="about-top">
          <div className="about-photo-bezel">
            <figure className="about-photo">
              <img
                src="/images/fleet-hub.webp"
                srcSet="/images/fleet-hub-sm.webp 676w, /images/fleet-hub.webp 1164w"
                sizes="(max-width: 980px) 100vw, 50vw"
                width={1164}
                height={655}
                alt="Commercial trucks parked in a row at a logistics hub at dusk"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="about-photo-caption">
                {CONTACT.companyName}
              </figcaption>
            </figure>
          </div>

          <div className="about-copy">
            <Eyebrow tone="cyan">05 / About us</Eyebrow>
            <h2 id="about-title">{ABOUT_CONTENT.title}</h2>
            <div className="about-text">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="vm-grid">
          {visionMission.map(({ label, title, text, Icon, accent }) => (
            <article
              key={label}
              className="vm-card specular-card"
              data-accent={accent}
            >
              <div className="vm-card-head">
                <span className="vm-icon-badge" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.9} />
                </span>
                <p className="vm-label">{sentence(label)}</p>
              </div>
              <h3>{title}</h3>
              <p className="vm-text">{text}</p>
            </article>
          ))}
        </div>

        <section
          id="commitment"
          className="commitment-strip specular-card"
          aria-labelledby="commitment-title"
        >
          <div className="commitment-main">
            <p className="eyebrow eyebrow-solar">Our commitment</p>
            <h3 id="commitment-title" className="commitment-statement">
              <span className="commitment-lead">{statementLead}</span>{" "}
              <span className="commitment-accent">{statementPoint}</span>
            </h3>
            <p className="commitment-supporting">
              {COMMITMENT_CONTENT.supporting}
            </p>
          </div>
          <ul
            className="commitment-pillars"
            aria-label={COMMITMENT_CONTENT.focusIntro}
          >
            {COMMITMENT_CONTENT.pillars.map((pillar, index) => (
              <li
                key={pillar}
                className="commitment-pillar"
                data-accent={index === 1 ? "cyan" : "solar"}
              >
                <span className="commitment-pillar-icon" aria-hidden="true">
                  <Check size={14} strokeWidth={2.6} />
                </span>
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section
      id="partner"
      className="section surface-void partner"
      aria-labelledby="partner-title"
    >
      <div className="partner-media" aria-hidden="true">
        <img
          src="/images/highway-network.webp"
          srcSet="/images/highway-network-sm.webp 720w, /images/highway-network.webp 1344w"
          sizes="100vw"
          width={1344}
          height={756}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="container partner-layout">
        <div className="partner-copy">
          <Eyebrow tone="solar">06 / Partner with us</Eyebrow>
          <h2 id="partner-title">
            {PARTNER_CONTENT.sectionTitle.replace("!", ".")}
          </h2>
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
              href={`mailto:${CONTACT.salesEmail}?subject=TRUCKNEX%20Partnership%20Enquiry`}
              className="btn btn-glass"
            >
              <Mail size={16} aria-hidden="true" />
              Email us
            </a>
          </div>
        </div>

        <div className="partner-panel specular-card">
          <div className="partner-panel-head">
            <h3>We invite</h3>
            <span>{PARTNER_CONTENT.tagline}</span>
          </div>
          <ul className="partner-list">
            {PARTNER_CONTENT.invitees.map((category, index) => {
              const CategoryIcon = PARTNER_ICONS[index] ?? ArrowRight;
              return (
                <li key={category}>
                  <a
                    href={WHATSAPP_LINKS.partnerCategory(category)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="partner-row"
                    data-accent={index % 2 === 0 ? "solar" : "cyan"}
                  >
                    <span className="partner-row-icon" aria-hidden="true">
                      <CategoryIcon size={16} strokeWidth={1.9} />
                    </span>
                    <span className="partner-name">{category}</span>
                    <ArrowRight
                      size={16}
                      className="partner-arrow"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section
      id="contact"
      className="section closing surface-band"
      aria-labelledby="closing-title"
    >
      <div className="container">
        <div className="closing-card specular-card">
          <div className="closing-grid">
            <div className="closing-copy">
              <Eyebrow tone="solar">Get started</Eyebrow>
              <h2 id="closing-title">{HERO_CONTENT.motto}</h2>
              <p className="closing-lead">
                Talk to the TRUCKNEX team about AdBlue, fuel, FASTag, insurance,
                drivers, body building, finance, GPS tracking or partnerships.
              </p>

              <div className="closing-direct">
                <a
                  href={CONTACT.phoneHref}
                  className="closing-direct-link"
                  data-accent="cyan"
                >
                  <span className="closing-direct-icon" aria-hidden="true">
                    <Phone size={17} strokeWidth={1.9} />
                  </span>
                  <span className="closing-direct-meta">
                    <span className="closing-direct-label">Call directly</span>
                    <span className="closing-direct-value">
                      {CONTACT.phoneDisplay}
                    </span>
                  </span>
                </a>

                {CONTACT.emails.map((item) => (
                  <a
                    key={item.address}
                    href={item.href}
                    className="closing-direct-link"
                    data-accent={item.accent}
                  >
                    <span className="closing-direct-icon" aria-hidden="true">
                      <Mail size={17} strokeWidth={1.9} />
                    </span>
                    <span className="closing-direct-meta">
                      <span className="closing-direct-label">{item.label}</span>
                      <span className="closing-direct-value">
                        {item.address}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <FleetEnquiryBuilder />
          </div>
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
      <Partners />
      <ClosingCta />
    </main>
  );
}
