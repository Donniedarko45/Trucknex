import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import HomePage from "./pages/HomePage";
import { Brand } from "./components/Brand";
import { WhatsAppIcon } from "./components/Icons";
import { CONTACT, SERVICES, WHATSAPP_LINKS } from "./data/content";

const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Partners", href: "#partner" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const focusWithin = useRef(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (menuOpen || focusWithin.current || y < 120) setHidden(false);
      else if (y > lastY.current + 8) setHidden(true);
      else if (y < lastY.current - 8) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", closeOnDesktop);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", closeOnDesktop);
      document.documentElement.classList.remove("menu-open");
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header
      className="site-header"
      data-scrolled={scrolled || menuOpen}
      data-hidden={hidden && !menuOpen}
      onFocus={() => {
        focusWithin.current = true;
        setHidden(false);
      }}
      onBlur={() => {
        focusWithin.current = false;
      }}
    >
      <div className="container header-inner">
        <Brand onClick={close} />

        <nav className="desktop-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={WHATSAPP_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm header-cta"
          >
            <WhatsAppIcon size={16} />
            <span className="header-cta-label">
              WhatsApp<span className="header-cta-extra"> us</span>
            </span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        className="mobile-menu"
        aria-label="Mobile"
        hidden={!menuOpen}
      >
        <div className="container">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
          <a href={CONTACT.phoneHref} className="mobile-menu-call" onClick={close}>
            Call {CONTACT.phoneDisplay}
          </a>
        </div>
      </nav>
    </header>
  );
}

/** Floating WhatsApp shortcut: shown once the hero is gone, hidden again at the closing call to action. */
function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const closing = document.querySelector(".closing");
    const footer = document.querySelector(".site-footer");
    if (!hero || !("IntersectionObserver" in window)) return;
    const state = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => state.set(entry.target, entry.isIntersecting));
      const heroVisible = state.get(hero) ?? true;
      const endVisible =
        (closing && state.get(closing)) || (footer && state.get(footer));
      setVisible(!heroVisible && !endVisible);
    });
    [hero, closing, footer].forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <a
      href={WHATSAPP_LINKS.general}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      data-visible={visible}
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
    >
      <WhatsAppIcon size={20} />
      <span>Chat with us</span>
    </a>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Brand />
          <nav className="footer-nav" aria-label="Footer">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-grid">
          <div className="footer-about">
            <p className="footer-company">{CONTACT.companyName}</p>
            <p>{CONTACT.positioning}.</p>
          </div>

          <div className="footer-col">
            <h2>Services</h2>
            <ul className="footer-services">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`}>{service.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <a href={WHATSAPP_LINKS.general} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref}>{CONTACT.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {CONTACT.companyName}. All rights reserved.
          </span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<Navigate to="/#about" replace />} />
        <Route path="/solutions" element={<Navigate to="/#services" replace />} />
        <Route path="/network" element={<Navigate to="/#progress" replace />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        <Route path="/track" element={<Navigate to="/#gps-tracking" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
