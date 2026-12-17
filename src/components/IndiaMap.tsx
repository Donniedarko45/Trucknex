import { useEffect, useState } from "react";
import { HIGHWAYS, HUBS, MAP, OUTLINE_PATH } from "../data/networkData";
import { prefersReducedMotion, useInView } from "../hooks/useInView";

/** Seconds a dot takes to run each highway; varied so the dots never move in step. */
const RUN_SECONDS = [11, 12, 7, 15, 13, 14];

export default function IndiaMap() {
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    if (inView && !prefersReducedMotion()) setMoving(true);
  }, [inView]);

  return (
    <figure ref={ref} className="india-map" data-drawn={inView}>
      <svg
        viewBox={`0 0 ${MAP.width} ${MAP.height}`}
        role="img"
        aria-labelledby="india-map-title"
      >
        <title id="india-map-title">
          Map of India showing the Golden Quadrilateral and NH44 national
          highways linking Delhi, Mumbai, Kolkata, Chennai, Bengaluru and
          Hyderabad
        </title>
        <defs>
          <clipPath id="india-land">
            <path d={OUTLINE_PATH} />
          </clipPath>
          <pattern
            id="india-dots"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3.5" cy="3.5" r="0.9" />
          </pattern>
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
              style={{ transitionDelay: `${index * 140}ms` }}
            />
          ))}
        </g>

        {moving && (
          <g className="india-traffic" aria-hidden="true">
            {HIGHWAYS.map((d, index) => (
              <circle key={d} r="3.2">
                <animateMotion
                  dur={`${RUN_SECONDS[index]}s`}
                  begin={`${1.2 + index * 0.35}s`}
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

        <g className="india-hubs">
          {HUBS.map((hub, index) => {
            const below = hub.side === "below";
            const anchor = hub.side === "below" ? "middle" : hub.side;
            const dx = below ? 0 : hub.side === "end" ? -9 : 9;
            return (
              <g
                key={hub.name}
                className="india-hub"
                style={{ transitionDelay: `${500 + index * 70}ms` }}
              >
                <circle cx={hub.x} cy={hub.y} r="4.5" />
                <text
                  x={hub.x + dx}
                  y={hub.y}
                  dy={below ? "1.25em" : "0.35em"}
                  textAnchor={anchor}
                >
                  {hub.name}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <figcaption>
        <span className="india-key" aria-hidden="true" />
        Golden Quadrilateral and NH44, the highways linking India's metros
      </figcaption>
    </figure>
  );
}
