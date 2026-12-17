import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ArrowUp, Mail, Menu, Phone, X } from "lucide-react";
import HomePage from "./pages/HomePage";
import { Brand } from "./components/Brand";
import { WhatsAppIcon } from "./components/Icons";
import { CONTACT, SERVICES, WHATSAPP_LINKS } from "./data/content";

const NAV_ITEMS = [
  { id: "services", index: "01", label: "Services", href: "#services" },
  { id: "how-it-works", index: "02", label: "How it works", href: "#how-it-works" },
  { id: "about", index: "03", label: "About", href: "#about" },
  { id: "partner", index: "04", label: "Partners", href: "#partner" },
  { id: "contact", index: "05", label: "Contact", href: "#contact" },
] as const;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface HeaderProps {
  menuOpen: boolean;
  setMenuOpen: Dispatch<SetStateAction<boolean>>;
}

function Header({ menuOpen, setMenuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const lastY = useRef(0);
  const focusWithin = useRef(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement>(null);
  const { pathname } = useLocation();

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
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const resolveActive = () => {
      const y = window.scrollY;
      if (y < 240) {
        setActiveSection("");
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 72;
      if (nearBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const threshold = 148;
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    resolveActive();

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(resolveActive, {
        rootMargin: "-18% 0px -58% 0px",
        threshold: [0, 0.1],
      });
      sections.forEach((section) => observer?.observe(section));
    }

    window.addEventListener("scroll", resolveActive, { passive: true });
    window.addEventListener("hashchange", resolveActive);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", resolveActive);
      window.removeEventListener("hashchange", resolveActive);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    setHidden(false);
    document.documentElement.classList.add("menu-open");
    firstDrawerLinkRef.current?.focus();

    const getTrapElements = (): HTMLElement[] => {
      const drawerEl = drawerRef.current;
      const drawerFocusable = drawerEl
        ? Array.from(drawerEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
        : [];
      return toggleRef.current
        ? [toggleRef.current, ...drawerFocusable]
        : drawerFocusable;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = getTrapElements();
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !focusables.includes(active)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 981px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    if (desktopQuery.matches) {
      setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", closeOnDesktop);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", closeOnDesktop);
      document.documentElement.classList.remove("menu-open");
    };
  }, [menuOpen, setMenuOpen]);

  const closeMenu = (restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) {
      toggleRef.current?.focus();
    }
  };

  return (
    <>
      <header
        className="site-header"
        data-scrolled={scrolled || menuOpen}
        data-menu-open={menuOpen}
        data-hidden={hidden && !menuOpen}
        onFocus={() => {
          focusWithin.current = true;
          setHidden(false);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            focusWithin.current = false;
          }
        }}
      >
        <div className="container header-inner">
          <Brand onClick={() => closeMenu(false)} />

          <nav className="desktop-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="nav-link"
                aria-current={activeSection === item.id ? "location" : undefined}
              >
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
              {menuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        className="mobile-drawer-backdrop"
        data-open={menuOpen}
        aria-hidden="true"
        inert={!menuOpen}
        onClick={() => closeMenu(true)}
      />

      <nav
        ref={drawerRef}
        id="mobile-menu"
        className="mobile-drawer"
        aria-label="Mobile navigation"
        data-open={menuOpen}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="container mobile-drawer-inner">
          <div className="mobile-drawer-list">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                ref={idx === 0 ? firstDrawerLinkRef : undefined}
                href={item.href}
                className="mobile-drawer-link"
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => closeMenu(false)}
              >
                <span className="mobile-drawer-link-left">
                  <span className="mobile-drawer-index" aria-hidden="true">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </span>
                <span className="mobile-drawer-dot" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="mobile-drawer-footer">
            <a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => closeMenu(false)}
            >
              <WhatsAppIcon size={18} />
              Chat on WhatsApp
            </a>
            <a
              href={CONTACT.phoneHref}
              className="btn btn-ghost-light"
              onClick={() => closeMenu(false)}
            >
              <Phone size={16} aria-hidden="true" />
              Call {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

/** Compact floating WhatsApp shortcut: hidden over Hero, Contact stage, Footer, or when mobile drawer is open. */
function FloatingWhatsApp({ hiddenByMenu }: { hiddenByMenu: boolean }) {
  const [inRange, setInRange] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const contact = document.getElementById("contact");
    const footer = document.querySelector(".site-footer");
    if (!hero || !("IntersectionObserver" in window)) return;

    const state = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => state.set(entry.target, entry.isIntersecting));
      const heroVisible = state.get(hero) ?? true;
      const contactVisible = contact ? (state.get(contact) ?? false) : false;
      const footerVisible = footer ? (state.get(footer) ?? false) : false;
      setInRange(!heroVisible && !contactVisible && !footerVisible);
    });

    [hero, contact, footer].forEach((node) => {
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [pathname]);

  const visible = inRange && !hiddenByMenu;

  return (
    <a
      href={WHATSAPP_LINKS.general}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with TRUCKNEX on WhatsApp"
      data-visible={visible}
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
    >
      <span className="floating-whatsapp-tooltip" aria-hidden="true">
        Chat on WhatsApp
      </span>
      <WhatsAppIcon size={22} />
    </a>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer surface-obsidian">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <div className="footer-meta">
              <p className="footer-company">{CONTACT.companyName}</p>
              <p className="footer-positioning">{CONTACT.positioning}.</p>
            </div>
            <p className="footer-motto">{CONTACT.motto}</p>
          </div>

          <div className="footer-col">
            <h2>Platform</h2>
            <nav aria-label="Footer navigation">
              <ul>
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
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

          <div className="footer-col footer-contact">
            <h2>Direct Contact</h2>
            <ul>
              <li>
                <a href={CONTACT.phoneHref}>
                  <Phone size={15} aria-hidden="true" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_LINKS.general}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={15} />
                  <span>WhatsApp Desk</span>
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref}>
                  <Mail size={15} aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {CONTACT.companyName}. All rights reserved.
          </span>
          <a href="#top" className="footer-top-link">
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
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
      <FloatingWhatsApp hiddenByMenu={menuOpen} />
    </div>
  );
}
