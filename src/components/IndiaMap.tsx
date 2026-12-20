import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import {
  CORRIDORS,
  HIGHWAYS,
  HUBS,
  MAP,
  NETWORK_MOTION,
  OUTLINE_PATH,
  type Corridor,
  type Hub,
} from "../data/networkData";
import { prefersReducedMotion, useInView } from "../hooks/useInView";

/** Seconds a dot takes to run each highway; varied so the dots never move in step. */
const RUN_SECONDS = [11, 12, 7, 15, 13, 14];

const PILL_HEIGHT = 17;

type RouteOption = {
  readonly id: string;
  readonly label: string;
  readonly highway: string | null;
  readonly corridor: Corridor | null;
};

const ROUTE_OPTIONS: readonly RouteOption[] = [
  { id: "all", label: "All Routes", highway: null, corridor: null },
  ...CORRIDORS.map((corridor) => ({
    id: corridor.id,
    label: `${corridor.from} ⇄ ${corridor.to}`,
    highway: corridor.highway,
    corridor,
  })),
];

const VALID_ROUTE_IDS = new Set(ROUTE_OPTIONS.map((option) => option.id));

function pillRectFor(hub: Hub) {
  const anchorX = hub.x + hub.dx;
  const x =
    hub.anchor === "start"
      ? anchorX
      : hub.anchor === "end"
        ? anchorX - hub.pillWidth
        : anchorX - hub.pillWidth / 2;
  const y = hub.y + hub.dy - PILL_HEIGHT / 2;
  return {
    x,
    y,
    width: hub.pillWidth,
    height: PILL_HEIGHT,
    centerX: x + hub.pillWidth / 2,
    centerY: hub.y + hub.dy,
  };
}

export default function IndiaMap() {
  const [ref, inView] = useInView<HTMLElement>(0.25);
  const [reducedMotion, setReducedMotion] = useState(() =>
    prefersReducedMotion(),
  );
  const [selectedId, setSelectedId] = useState<string>("all");
  const [viaKeyboard, setViaKeyboard] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const onSelectCorridor = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const corridorId = customEvent.detail;
      if (typeof corridorId === "string" && VALID_ROUTE_IDS.has(corridorId)) {
        setViaKeyboard(true);
        setSelectedId(corridorId);
      }
    };

    window.addEventListener("trucknex:select-corridor", onSelectCorridor);
    return () => {
      window.removeEventListener("trucknex:select-corridor", onSelectCorridor);
    };
  }, []);

  const activeOption =
    ROUTE_OPTIONS.find((option) => option.id === selectedId) ??
    ROUTE_OPTIONS[0];
  const selectedCorridor = activeOption.corridor;

  const drawn = inView || reducedMotion;
  const showMotion = inView && !reducedMotion;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const total = ROUTE_OPTIONS.length;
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
    setSelectedId(ROUTE_OPTIONS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const corridorDurationSec = selectedCorridor
    ? Math.max(
        5.5,
        Number(
          ((selectedCorridor.km * NETWORK_MOTION.msPerKm) / 210).toFixed(1),
        ),
      )
    : 8;

  const pillTransition =
    viaKeyboard || reducedMotion
      ? { duration: 0 }
      : { type: "spring" as const, bounce: 0, duration: 0.3 };

  return (
    <figure
      ref={ref}
      className="india-console specular-card"
      data-drawn={drawn}
      data-mode={selectedCorridor ? "corridor" : "all"}
      data-instant={viaKeyboard ? "true" : undefined}
    >
      <div className="india-console-head">
        <div className="india-console-status">
          <span className="india-status-meta">
            <span className="india-status-dot" aria-hidden="true" />
            <span>India Freight Network</span>
          </span>
          <span className="india-status-badge">
            {selectedCorridor ? selectedCorridor.highway : "GQ + NH44"}
          </span>
        </div>

        <div
          className="india-tabs"
          role="tablist"
          aria-label="Freight corridors"
        >
          {ROUTE_OPTIONS.map((option, index) => {
            const isSelected = option.id === selectedId;
            return (
              <button
                key={option.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`corridor-tab-${option.id}`}
                type="button"
                role="tab"
                className="india-tab"
                aria-selected={isSelected}
                aria-controls="india-map-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => {
                  setViaKeyboard(false);
                  setSelectedId(option.id);
                }}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="corridor-active-pill"
                    className="india-tab-pill"
                    transition={pillTransition}
                    aria-hidden="true"
                  />
                )}
                <span className="india-tab-content">
                  <span className="india-tab-label">{option.label}</span>
                  {option.highway && (
                    <span className="india-tab-code">{option.highway}</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="india-map-panel"
        role="tabpanel"
        aria-labelledby={`corridor-tab-${selectedId}`}
        className="india-stage"
      >
        <svg
          viewBox={`0 0 ${MAP.width} ${MAP.height}`}
          role="img"
          aria-labelledby="india-map-title"
          className="india-svg"
        >
          <title id="india-map-title">
            {selectedCorridor
              ? `Map of India highlighting the ${selectedCorridor.from} to ${selectedCorridor.to} freight corridor via ${selectedCorridor.highway}`
              : "Map of India showing the Golden Quadrilateral and NH44 national highways linking Delhi, Mumbai, Kolkata, Chennai, Bengaluru and Hyderabad"}
          </title>

          <defs>
            <clipPath id="india-land">
              <path d={OUTLINE_PATH} />
            </clipPath>
            <pattern
              id="india-dots"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="4" r="0.85" />
            </pattern>
            <filter
              id="india-corridor-glow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path className="india-land" d={OUTLINE_PATH} />
          <rect
            className="india-dots"
            width={MAP.width}
            height={MAP.height}
            fill="url(#india-dots)"
            clipPath="url(#india-land)"
          />
          <path className="india-edge" d={OUTLINE_PATH} />

          <g className="india-roads">
            {HIGHWAYS.map((d, index) => (
              <path
                key={d}
                id={`india-road-${index}`}
                d={d}
                pathLength={1}
                style={
                  reducedMotion
                    ? undefined
                    : { transitionDelay: `${index * 90}ms` }
                }
              />
            ))}
          </g>

          {selectedCorridor && (
            <g className="india-corridor-layer">
              <path
                className="india-corridor-halo"
                d={selectedCorridor.path}
                filter="url(#india-corridor-glow)"
              />
              <path
                id="india-active-corridor"
                className="india-corridor-active"
                d={selectedCorridor.path}
              />
            </g>
          )}

          {showMotion && !selectedCorridor && (
            <g className="india-traffic india-traffic-all" aria-hidden="true">
              {HIGHWAYS.map((d, index) => (
                <circle key={d} r="2.7">
                  <animateMotion
                    dur={`${RUN_SECONDS[index]}s`}
                    begin={`${0.6 + index * 0.35}s`}
                    repeatCount="indefinite"
                    keyPoints={index % 2 ? "1;0" : "0;1"}
                    keyTimes="0;1"
                    calcMode="linear"
                  >
                    <mpath href={`#india-road-${index}`} />
                  </animateMotion>
                </circle>
              ))}
            </g>
          )}

          {showMotion && selectedCorridor && (
            <g className="india-traffic india-traffic-focus" aria-hidden="true">
              <circle key={selectedCorridor.id} r="3.5">
                <animateMotion
                  dur={`${corridorDurationSec}s`}
                  begin="0.1s"
                  repeatCount="indefinite"
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="linear"
                >
                  <mpath href="#india-active-corridor" />
                </animateMotion>
              </circle>
            </g>
          )}

          <g className="india-hubs">
            {HUBS.map((hub, index) => {
              const pill = pillRectFor(hub);
              const isEndpoint = selectedCorridor
                ? hub.name === selectedCorridor.from ||
                  hub.name === selectedCorridor.to
                : true;
              const isHighlighted = Boolean(selectedCorridor && isEndpoint);

              return (
                <g
                  key={hub.name}
                  className="india-hub"
                  data-active={isEndpoint ? "true" : "false"}
                  data-highlight={isHighlighted ? "true" : undefined}
                  style={
                    reducedMotion
                      ? undefined
                      : { transitionDelay: `${260 + index * 45}ms` }
                  }
                >
                  {hub.leader && (
                    <line
                      className="india-hub-leader"
                      x1={hub.x + 2}
                      y1={hub.y - 3}
                      x2={pill.x + 3}
                      y2={pill.y + pill.height}
                    />
                  )}
                  {isHighlighted && (
                    <circle
                      className="india-hub-ring"
                      cx={hub.x}
                      cy={hub.y}
                      r="8"
                    />
                  )}
                  <circle
                    className="india-hub-dot"
                    cx={hub.x}
                    cy={hub.y}
                    r={isHighlighted ? 4.8 : 4}
                  />
                  <rect
                    className="india-hub-pill"
                    x={pill.x}
                    y={pill.y}
                    width={pill.width}
                    height={pill.height}
                    rx="4.5"
                  />
                  <text
                    className="india-hub-label"
                    x={pill.centerX}
                    y={pill.centerY}
                    dy="0.34em"
                    textAnchor="middle"
                  >
                    {hub.name}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <figcaption className="india-telemetry" aria-live="polite">
        {selectedCorridor ? (
          <>
            <div className="india-telemetry-route">
              <span className="india-highway-badge">
                {selectedCorridor.highway}
              </span>
              <span className="india-telemetry-via">
                Via {selectedCorridor.via.join(" · ")}
              </span>
            </div>
            <div className="india-telemetry-stats">
              <span>{selectedCorridor.km.toLocaleString("en-IN")} km</span>
              <span className="india-telemetry-sep" aria-hidden="true">
                ·
              </span>
              <span>{selectedCorridor.transit}</span>
            </div>
          </>
        ) : (
          <>
            <div className="india-telemetry-route">
              <span className="india-key" aria-hidden="true" />
              <span className="india-telemetry-title">
                Golden Quadrilateral &amp; NH44
              </span>
            </div>
            <div className="india-telemetry-stats">
              <span>6 major hubs connected</span>
            </div>
          </>
        )}
      </figcaption>
    </figure>
  );
}
