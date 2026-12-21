import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CornerDownLeft,
  Handshake,
  Mail,
  Phone,
  Route,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { BrandMark } from "./Brand";
import { ServiceIcon, WhatsAppIcon } from "./Icons";
import {
  CONTACT,
  PARTNER_CONTENT,
  SERVICE_SHORT,
  SERVICES,
  WHATSAPP_LINKS,
} from "../data/content";
import { CORRIDORS } from "../data/networkData";

export interface CommandPaletteProps {
  open: boolean;
  viaKeyboard: boolean;
  onClose: (restoreFocus?: boolean) => void;
}

type CommandGroup = "Services" | "India Corridors" | "Quick Actions" | "Partners";

interface CommandItem {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  badge: string;
  accent: "cyan" | "solar";
  external?: boolean;
  keywords: string;
  icon: ReactNode;
  run: () => void;
}

const GROUP_ORDER: readonly CommandGroup[] = [
  "Services",
  "India Corridors",
  "Quick Actions",
  "Partners",
];

const FOCUSABLE_SELECTOR =
  'input:not([disabled]):not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])';

function scrollToSection(id: string, block: ScrollLogicalPosition = "start") {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block });
  if (!el.hasAttribute("tabindex")) {
    el.setAttribute("tabindex", "-1");
  }
  el.focus({ preventScroll: true });
}

function scoreMatch(query: string, title: string, haystack: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 1;

  const lowerTitle = title.toLowerCase();
  if (lowerTitle === q) return 100;
  if (lowerTitle.startsWith(q)) return 85;
  if (lowerTitle.includes(q)) return 70;

  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.every((token) => haystack.includes(token))) {
    return 55;
  }

  let qi = 0;
  for (let i = 0; i < haystack.length && qi < q.length; i++) {
    if (haystack[i] === q[qi]) qi++;
  }
  return qi === q.length ? 30 : 0;
}

export default function CommandPalette({
  open,
  viaKeyboard,
  onClose,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const restoreFocusRef = useRef(true);

  const handleClose = useCallback(
    (restoreFocus = true) => {
      restoreFocusRef.current = restoreFocus;
      onClose(restoreFocus);
    },
    [onClose],
  );

  const allItems = useMemo<CommandItem[]>(() => {
    const serviceItems: CommandItem[] = SERVICES.map((service) => ({
      id: `service-${service.id}`,
      group: "Services",
      title: service.title,
      subtitle: `${service.tag} · ${service.telemetry.highlights.join(" · ")}`,
      badge: service.number,
      accent:
        service.id === "adblue-def-network" ||
        service.id === "fuel-rewards" ||
        service.id === "fastag-management" ||
        service.id === "fuel-finance"
          ? "solar"
          : "cyan",
      keywords: [
        service.title,
        SERVICE_SHORT[service.id] ?? "",
        service.tag,
        service.description,
        ...service.telemetry.highlights,
      ]
        .join(" ")
        .toLowerCase(),
      icon: <ServiceIcon name={service.iconName} size={16} />,
      run: () => {
        handleClose(false);
        window.dispatchEvent(
          new CustomEvent("trucknex:focus-service", { detail: service.id }),
        );
        requestAnimationFrame(() => {
          requestAnimationFrame(() => scrollToSection(service.id, "center"));
        });
      },
    }));

    const corridorItems: CommandItem[] = [
      {
        id: "corridor-all",
        group: "India Corridors",
        title: "All India Routes",
        subtitle: "Golden Quadrilateral & NH44 freight spine",
        badge: "MAP",
        accent: "cyan",
        keywords: "all routes india map golden quadrilateral nh44 corridors network",
        icon: <Route size={16} aria-hidden="true" />,
        run: () => {
          handleClose(false);
          window.dispatchEvent(
            new CustomEvent("trucknex:select-corridor", { detail: "all" }),
          );
          requestAnimationFrame(() => scrollToSection("progress"));
        },
      },
      ...CORRIDORS.map<CommandItem>((corridor) => ({
        id: `corridor-${corridor.id}`,
        group: "India Corridors",
        title: `${corridor.from} ⇄ ${corridor.to}`,
        subtitle: `${corridor.highway} · via ${corridor.via.join(", ")} · ${corridor.km.toLocaleString("en-IN")} km (${corridor.transit})`,
        badge: corridor.highway,
        accent: "solar",
        keywords: [
          corridor.from,
          corridor.to,
          corridor.highway,
          corridor.id,
          ...corridor.via,
          "corridor route map highway",
        ]
          .join(" ")
          .toLowerCase(),
        icon: <Route size={16} aria-hidden="true" />,
        run: () => {
          handleClose(false);
          window.dispatchEvent(
            new CustomEvent("trucknex:select-corridor", { detail: corridor.id }),
          );
          requestAnimationFrame(() => scrollToSection("progress"));
        },
      })),
    ];

    const quickActionItems: CommandItem[] = [
      {
        id: "action-whatsapp",
        group: "Quick Actions",
        title: "Chat on WhatsApp",
        subtitle: "Connect directly with the TRUCKNEX fleet desk",
        badge: "LIVE",
        accent: "solar",
        external: true,
        keywords: "chat whatsapp message talk team support enquiry",
        icon: <WhatsAppIcon size={16} />,
        run: () => {
          handleClose(true);
          window.open(WHATSAPP_LINKS.general, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-builder",
        group: "Quick Actions",
        title: "Fleet Enquiry Builder",
        subtitle: "Select services & fleet size for an instant WhatsApp brief",
        badge: "ENQUIRE",
        accent: "cyan",
        keywords: "fleet enquiry builder contact get started form quote",
        icon: <SlidersHorizontal size={16} aria-hidden="true" />,
        run: () => {
          handleClose(false);
          requestAnimationFrame(() => scrollToSection("contact"));
        },
      },
      {
        id: "action-call",
        group: "Quick Actions",
        title: `Call ${CONTACT.phoneDisplay}`,
        subtitle: "Speak directly with TRUCKNEX operations",
        badge: "CALL",
        accent: "cyan",
        keywords: `call phone telephone dial ${CONTACT.phoneDisplay} ${CONTACT.whatsappNumber}`,
        icon: <Phone size={16} aria-hidden="true" />,
        run: () => {
          handleClose(true);
          window.location.href = CONTACT.phoneHref;
        },
      },
      {
        id: "action-email-info",
        group: "Quick Actions",
        title: `General Enquiries — ${CONTACT.infoEmail}`,
        subtitle: "Platform questions, fleet onboarding & general enquiries",
        badge: "INFO",
        accent: "solar",
        keywords: `email mail general enquiries contact ${CONTACT.infoEmail}`,
        icon: <Mail size={16} aria-hidden="true" />,
        run: () => {
          handleClose(true);
          window.location.href = CONTACT.infoEmailHref;
        },
      },
      {
        id: "action-email-sales",
        group: "Quick Actions",
        title: `Sales Enquiries — ${CONTACT.salesEmail}`,
        subtitle: "Fleet pricing, bulk AdBlue, FASTag & partnership sales",
        badge: "SALES",
        accent: "solar",
        keywords: `email mail sales enquiries business partnerships contact ${CONTACT.salesEmail}`,
        icon: <Mail size={16} aria-hidden="true" />,
        run: () => {
          handleClose(true);
          window.location.href = CONTACT.salesEmailHref;
        },
      },
      {
        id: "action-email",
        group: "Quick Actions",
        title: `Email ${CONTACT.email}`,
        subtitle: "Direct desk email enquiry",
        badge: "EMAIL",
        accent: "cyan",
        keywords: `email mail contact direct ${CONTACT.email}`,
        icon: <Mail size={16} aria-hidden="true" />,
        run: () => {
          handleClose(true);
          window.location.href = CONTACT.emailHref;
        },
      },
    ];

    const partnerItems: CommandItem[] = PARTNER_CONTENT.invitees.map(
      (category, idx) => ({
        id: `partner-${idx}`,
        group: "Partners",
        title: category,
        subtitle: "Join the TRUCKNEX partner network on WhatsApp",
        badge: "PARTNER",
        accent: "cyan",
        external: true,
        keywords: `${category} partner partnership network join supplier`.toLowerCase(),
        icon: <Handshake size={16} aria-hidden="true" />,
        run: () => {
          handleClose(true);
          window.open(
            WHATSAPP_LINKS.partnerCategory(category),
            "_blank",
            "noopener,noreferrer",
          );
        },
      }),
    );

    return [
      ...serviceItems,
      ...corridorItems,
      ...quickActionItems,
      ...partnerItems,
    ];
  }, [handleClose]);

  const { flatItems, grouped } = useMemo(() => {
    const trimmed = query.trim();
    const scoredEntries = trimmed
      ? allItems
          .map((item) => ({
            item,
            score: scoreMatch(trimmed, item.title, item.keywords),
          }))
          .filter((entry) => entry.score > 0)
          .sort((a, b) => b.score - a.score)
      : allItems.map((item) => ({ item, score: 1 }));

    const orderedGroups = trimmed
      ? [...GROUP_ORDER].sort((a, b) => {
          const maxA = Math.max(
            0,
            ...scoredEntries
              .filter((e) => e.item.group === a)
              .map((e) => e.score),
          );
          const maxB = Math.max(
            0,
            ...scoredEntries
              .filter((e) => e.item.group === b)
              .map((e) => e.score),
          );
          return maxB - maxA;
        })
      : GROUP_ORDER;

    const groups: Array<{
      group: CommandGroup;
      items: Array<{ item: CommandItem; flatIndex: number }>;
    }> = [];
    const orderedFlat: CommandItem[] = [];

    for (const groupName of orderedGroups) {
      const matches = scoredEntries
        .filter((entry) => entry.item.group === groupName)
        .map((entry) => entry.item);
      if (matches.length === 0) continue;
      const indexed = matches.map((item) => {
        const flatIndex = orderedFlat.length;
        orderedFlat.push(item);
        return { item, flatIndex };
      });
      groups.push({ group: groupName, items: indexed });
    }

    return { flatItems: orderedFlat, grouped: groups };
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
      if (restoreFocusRef.current && previouslyFocusedRef.current) {
        const target = previouslyFocusedRef.current;
        previouslyFocusedRef.current = null;
        requestAnimationFrame(() => target.focus());
      } else {
        previouslyFocusedRef.current = null;
      }
      return;
    }

    restoreFocusRef.current = true;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add("palette-open");
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose(true);
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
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

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("palette-open");
    };
  }, [open, handleClose]);

  useEffect(() => {
    if (!open) return;
    optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const count = flatItems.length;
    if (count === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((idx) => (idx + 1) % count);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((idx) => (idx - 1 + count) % count);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(count - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      flatItems[activeIndex]?.run();
    }
  };

  const activeItem = flatItems[activeIndex];

  return (
    <div
      className="cmdk-overlay"
      data-open={open}
      data-instant={viaKeyboard}
      aria-hidden={!open}
      inert={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose(true);
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Quick jump"
        className="cmdk-dialog"
        data-open={open}
        data-instant={viaKeyboard}
      >
        <div className="cmdk-header">
          <span className="cmdk-brand-chip" aria-hidden="true">
            <BrandMark size={18} />
          </span>
          <Search size={17} className="cmdk-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to services, corridors, partners, or contact..."
            aria-label="Search TruckNex services, corridors, partners, and actions"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-listbox"
            aria-autocomplete="list"
            aria-activedescendant={
              activeItem ? `cmdk-opt-${activeItem.id}` : undefined
            }
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
          />
          {query && (
            <button
              type="button"
              className="cmdk-clear-btn"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            >
              Clear
            </button>
          )}
          <button
            type="button"
            className="cmdk-close-btn"
            aria-label="Close quick jump"
            onClick={() => handleClose(true)}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div
          id="cmdk-listbox"
          role="listbox"
          aria-label="Quick jump results"
          className="cmdk-body"
        >
          {grouped.length === 0 ? (
            <div className="cmdk-empty">
              <p>No matches for &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  handleClose(true);
                  window.open(
                    WHATSAPP_LINKS.general,
                    "_blank",
                    "noopener,noreferrer",
                  );
                }}
              >
                <WhatsAppIcon size={15} />
                Ask TRUCKNEX on WhatsApp
              </button>
            </div>
          ) : (
            grouped.map(({ group, items }) => (
              <div key={group} className="cmdk-group" role="group" aria-label={group}>
                <div className="cmdk-group-label" aria-hidden="true">
                  {group}
                </div>
                {items.map(({ item, flatIndex }) => {
                  const isActive = flatIndex === activeIndex;
                  return (
                    <button
                      key={item.id}
                      ref={(node) => {
                        optionRefs.current[flatIndex] = node;
                      }}
                      id={`cmdk-opt-${item.id}`}
                      type="button"
                      role="option"
                      tabIndex={-1}
                      aria-selected={isActive}
                      className="cmdk-item"
                      data-active={isActive}
                      onMouseMove={() => {
                        if (activeIndex !== flatIndex) setActiveIndex(flatIndex);
                      }}
                      onClick={() => item.run()}
                    >
                      <span
                        className={`cmdk-item-icon cmdk-item-icon--${item.accent}`}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="cmdk-item-copy">
                        <span className="cmdk-item-title">{item.title}</span>
                        <span className="cmdk-item-sub">{item.subtitle}</span>
                      </span>
                      <span className="cmdk-item-meta">
                        <span className="cmdk-item-badge">{item.badge}</span>
                        {item.external ? (
                          <ArrowUpRight
                            size={14}
                            className="cmdk-item-arrow"
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowRight
                            size={14}
                            className="cmdk-item-arrow"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="cmdk-footer" aria-hidden="true">
          <div className="cmdk-hints">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> Navigate
            </span>
            <span>
              <kbd>
                <CornerDownLeft size={11} />
              </kbd>{" "}
              Select
            </span>
            <span>
              <kbd>ESC</kbd> Close
            </span>
          </div>
          <span className="cmdk-count mono">{flatItems.length} results</span>
        </div>
      </div>
    </div>
  );
}
