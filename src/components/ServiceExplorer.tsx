import { useEffect, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";
import { ServiceIcon, WhatsAppIcon } from "./Icons";
import ServiceVisual from "./ServiceVisuals";
import { CONTACT, SERVICES, WHATSAPP_LINKS } from "../data/content";

export default function ServiceExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viaKeyboard, setViaKeyboard] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      const idx = SERVICES.findIndex((s) => s.id === id);
      if (idx !== -1) {
        setActiveIndex(idx);
        document
          .getElementById("services")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const active = SERVICES[activeIndex];

  const selectIndex = (index: number, keyboard = false) => {
    setViaKeyboard(keyboard);
    setActiveIndex(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = [
      "ArrowDown",
      "ArrowUp",
      "ArrowRight",
      "ArrowLeft",
      "Home",
      "End",
    ];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    let next = activeIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (activeIndex + 1) % SERVICES.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (activeIndex - 1 + SERVICES.length) % SERVICES.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = SERVICES.length - 1;
    }

    selectIndex(next, true);
    const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>(
      '[role="tab"]',
    );
    tabs[next]?.focus();
  };

  return (
    <div>
      {/* Mobile / tablet quick horizontal selector */}
      <div
        className="mobile-service-pills"
        role="tablist"
        aria-label="Quick select service"
      >
        {SERVICES.map((service, index) => (
          <button
            key={service.id}
            type="button"
            role="tab"
            className="mobile-service-pill"
            aria-selected={activeIndex === index}
            onClick={() => selectIndex(index, false)}
          >
            {service.number} · {service.title}
          </button>
        ))}
      </div>

      <div className="explorer-grid">
        {/* Left Column: Dark Hairline 8-Service Index */}
        <div
          className="service-index"
          role="tablist"
          aria-label="TRUCKNEX services"
          aria-orientation="vertical"
          data-keyboard={viaKeyboard ? "true" : undefined}
          onKeyDown={handleKeyDown}
        >
          {SERVICES.map((service, index) => {
            const isSelected = activeIndex === index;
            return (
              <button
                key={service.id}
                id={`tab-${service.id}`}
                type="button"
                role="tab"
                className="service-tab"
                aria-selected={isSelected}
                aria-controls="service-preview-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectIndex(index, false)}
              >
                <span className="service-tab-icon">
                  <ServiceIcon name={service.iconName} size={18} />
                </span>
                <span className="service-tab-body">
                  <span className="service-tab-top">
                    <span className="service-tab-num">{service.number}</span>
                    <span className="service-tab-title">{service.title}</span>
                  </span>
                  <span className="service-tab-excerpt">
                    {service.description}
                  </span>
                </span>
                <span className="service-tab-tag">{service.tag}</span>
              </button>
            );
          })}
        </div>

        {/* Right Column: Sticky Obsidian Flagship Showcase Console */}
        <div
          id="service-preview-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="preview-console"
          data-keyboard={viaKeyboard ? "true" : undefined}
        >
          <div className="preview-topbar">
            <span className="mono-label">
              <span className="mono-dot" aria-hidden="true" />
              SERVICE {active.number} OF 08
            </span>
            <span className="preview-live-pill">
              <span className="live-dot" aria-hidden="true" />
              {active.telemetry.chip}
            </span>
          </div>

          <div key={active.id} className="preview-visual-wrap">
            <ServiceVisual serviceId={active.id} />
          </div>

          <div key={`${active.id}-detail`} className="preview-detail">
            <h3>{active.title}</h3>
            <p>{active.description}</p>

            <div className="preview-bullets">
              {active.telemetry.highlights.map((item) => (
                <span key={item}>
                  <Check size={13} strokeWidth={2.3} aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>

            <div className="preview-cta-row">
              <a
                href={WHATSAPP_LINKS.service(active.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-amber"
              >
                <WhatsAppIcon size={17} />
                Enquire for {active.title}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`TRUCKNEX Enquiry: ${active.title}`)}`}
                className="preview-email-link"
              >
                <Mail size={15} aria-hidden="true" />
                Send an Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
