import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { ServiceIcon } from "./Icons";
import {
  SERVICE_GROUPS,
  SERVICES,
  WHATSAPP_LINKS,
  type ServiceItem,
} from "../data/content";
import { prefersReducedMotion } from "../hooks/useInView";

type FilterId = "all" | (typeof SERVICE_GROUPS)[number]["id"];

type FilterTab = {
  readonly id: FilterId;
  readonly label: string;
  readonly count: number;
  readonly summary: string;
  readonly serviceIds: readonly string[];
};

const GROUP_LABELS: Record<(typeof SERVICE_GROUPS)[number]["id"], string> = {
  "running-costs": "Cut Running Costs",
  "protect-track": "Protect & Track",
  "drivers-vehicles": "Drivers & Vehicles",
};

const FILTER_TABS: readonly FilterTab[] = [
  {
    id: "all",
    label: "All Services",
    count: SERVICES.length,
    summary: "All eight essential trucking services through one TRUCKNEX team.",
    serviceIds: SERVICES.map((service) => service.id),
  },
  ...SERVICE_GROUPS.map((group) => ({
    id: group.id,
    label: GROUP_LABELS[group.id],
    count: group.serviceIds.length,
    summary: group.summary,
    serviceIds: group.serviceIds,
  })),
];

const RUNNING_COST_IDS = new Set<string>(SERVICE_GROUPS[0].serviceIds);

const SERVICE_BY_ID = new Map<string, ServiceItem>(
  SERVICES.map((service) => [service.id, service]),
);

function ServiceCard({
  service,
  isTargeted,
}: {
  service: ServiceItem;
  isTargeted: boolean;
}) {
  const [specsOpen, setSpecsOpen] = useState(false);
  const titleId = `${service.id}-title`;
  const specsId = `${service.id}-specs`;
  const accent = RUNNING_COST_IDS.has(service.id) ? "solar" : "cyan";

  return (
    <article
      id={service.id}
      className="service-card specular-card"
      data-accent={accent}
      data-targeted={isTargeted ? "true" : undefined}
      aria-labelledby={titleId}
    >
      <div className="service-card-top">
        <span className="service-icon-badge" aria-hidden="true">
          <ServiceIcon name={service.iconName} size={20} />
        </span>
        <div className="service-meta">
          <span className="service-number">{service.number}</span>
          <span className="service-tag">{service.tag}</span>
        </div>
      </div>

      <h3 id={titleId} className="service-title">
        {service.title}
      </h3>
      <p className="service-desc">{service.description}</p>

      <ul
        className="service-highlights"
        aria-label={`${service.title} highlights`}
      >
        {service.telemetry.highlights.map((highlight) => (
          <li key={highlight}>
            <Check size={13} strokeWidth={2.5} aria-hidden="true" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="service-specs-wrap">
        <button
          type="button"
          className="service-specs-toggle"
          aria-expanded={specsOpen}
          aria-controls={specsId}
          onClick={() => setSpecsOpen((open) => !open)}
        >
          <span>{specsOpen ? "Hide specs" : "View specs"}</span>
          <ChevronDown size={15} className="service-specs-chevron" aria-hidden="true" />
        </button>

        {specsOpen && (
          <div id={specsId} className="service-specs">
            <dl className="service-metrics">
              {service.telemetry.metrics.map((metric) => (
                <div key={metric.label} className="service-metric-row">
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
            <p className="service-specs-note">{service.telemetry.trackLabel}</p>
          </div>
        )}
      </div>

      <a
        className="service-link"
        href={WHATSAPP_LINKS.service(service.title)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Enquire on WhatsApp</span>
        <span className="sr-only"> about {service.title}</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

export default function ServiceGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [targetedId, setTargetedId] = useState<string | null>(null);
  const [viaKeyboard, setViaKeyboard] = useState(false);

  const activeFilterRef = useRef<FilterId>(activeFilter);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const targetTimerRef = useRef<number | null>(null);

  activeFilterRef.current = activeFilter;

  const focusServiceById = useCallback(
    (serviceId: string, shouldScroll: boolean) => {
      if (!SERVICE_BY_ID.has(serviceId)) return;

      const currentTab =
        FILTER_TABS.find((tab) => tab.id === activeFilterRef.current) ??
        FILTER_TABS[0];
      const hiddenByFilter = !currentTab.serviceIds.includes(serviceId);

      if (hiddenByFilter) {
        setViaKeyboard(true);
        setActiveFilter("all");
      }

      setTargetedId(serviceId);
      if (targetTimerRef.current !== null) {
        window.clearTimeout(targetTimerRef.current);
      }
      targetTimerRef.current = window.setTimeout(() => {
        setTargetedId((current) => (current === serviceId ? null : current));
        targetTimerRef.current = null;
      }, 2600);

      if (shouldScroll || hiddenByFilter) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const card = document.getElementById(serviceId);
            card?.scrollIntoView({
              behavior: prefersReducedMotion() ? "auto" : "smooth",
              block: "center",
            });
          });
        });
      }
    },
    [],
  );

  useEffect(() => {
    const syncFromHash = (shouldScroll: boolean) => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (hashId && SERVICE_BY_ID.has(hashId)) {
        focusServiceById(hashId, shouldScroll);
      }
    };

    syncFromHash(false);

    const onHashChange = () => syncFromHash(true);
    const onFocusService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (typeof customEvent.detail === "string") {
        focusServiceById(customEvent.detail, true);
      }
    };
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (!href) return;
      const serviceId = href.slice(1);
      if (SERVICE_BY_ID.has(serviceId)) {
        focusServiceById(serviceId, true);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("trucknex:focus-service", onFocusService);
    document.addEventListener("click", onDocumentClick);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("trucknex:focus-service", onFocusService);
      document.removeEventListener("click", onDocumentClick);
      if (targetTimerRef.current !== null) {
        window.clearTimeout(targetTimerRef.current);
      }
    };
  }, [focusServiceById]);

  const currentTab =
    FILTER_TABS.find((tab) => tab.id === activeFilter) ?? FILTER_TABS[0];
  const visibleServices = currentTab.serviceIds
    .map((id) => SERVICE_BY_ID.get(id))
    .filter((service): service is ServiceItem => Boolean(service));

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const total = FILTER_TABS.length;
    let nextIndex = -1;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % total;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + total) % total;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = total - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setViaKeyboard(true);
    setActiveFilter(FILTER_TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const pillTransition = viaKeyboard
    ? { duration: 0 }
    : { type: "spring" as const, bounce: 0, duration: 0.3 };

  return (
    <div
      className="services-shell"
      data-instant={viaKeyboard ? "true" : undefined}
    >
      <div className="service-filter-bar">
        <div
          className="service-tabs"
          role="tablist"
          aria-label="Filter trucking services by category"
        >
          {FILTER_TABS.map((tab, index) => {
            const isSelected = tab.id === activeFilter;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`service-tab-${tab.id}`}
                type="button"
                role="tab"
                className="service-tab"
                aria-selected={isSelected}
                aria-controls="service-cards-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => {
                  setViaKeyboard(false);
                  setActiveFilter(tab.id);
                }}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="service-filter-pill"
                    className="service-tab-pill"
                    transition={pillTransition}
                    aria-hidden="true"
                  />
                )}
                <span className="service-tab-content">
                  <span>{tab.label}</span>
                  <span className="service-tab-count">{tab.count}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="service-filter-summary" aria-live="polite">
          {currentTab.summary}
        </p>
      </div>

      <div
        id="service-cards-panel"
        role="tabpanel"
        aria-labelledby={`service-tab-${activeFilter}`}
        className="service-cards"
        data-layout={activeFilter === "all" ? "all" : "filtered"}
      >
        {visibleServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isTargeted={targetedId === service.id}
          />
        ))}
      </div>
    </div>
  );
}
