import { useState } from "react";
import {
  Check,
  CreditCard,
  Droplets,
  Landmark,
  ShieldCheck,
  UserCheck,
  Wifi,
} from "lucide-react";
import { CORRIDORS, HIGHWAYS, HUBS, MAP, OUTLINE_PATH } from "../data/networkData";

const ADBLUE_FORMATS = [
  {
    id: "bucket",
    label: "20L Bucket",
    ideal: "Individual Truck Owners",
    channel: "Direct Supplier Network",
    fulfilment: "Quick Pickup & Delivery",
    purityWidth: "100%",
  },
  {
    id: "drum",
    label: "210L Drum",
    ideal: "Growing Transport Fleets",
    channel: "Preferred Bulk Pricing",
    fulfilment: "Scheduled Yard Delivery",
    purityWidth: "100%",
  },
  {
    id: "bulk",
    label: "Bulk Supply",
    ideal: "Large Fleet Operators",
    channel: "Bulk Enquiry & Direct Supply",
    fulfilment: "Dedicated Logistics Support",
    purityWidth: "100%",
  },
] as const;

function AdBlueVisual() {
  const [formatIdx, setFormatIdx] = useState(1);
  const active = ADBLUE_FORMATS[formatIdx];

  return (
    <div className="sv-canvas">
      <div className="sv-bar">
        <span className="sv-badge">
          <Droplets size={13} aria-hidden="true" /> ISO 22241 · DEF SOURCING
        </span>
        <div className="sv-seg" role="group" aria-label="AdBlue supply formats">
          {ADBLUE_FORMATS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`sv-seg-btn ${formatIdx === idx ? "active" : ""}`}
              onClick={() => setFormatIdx(idx)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sv-adblue-grid">
        <div className="sv-spec-card">
          <span className="sv-micro">PACKAGING FORMAT</span>
          <strong>{active.label}</strong>
          <small>{active.ideal}</small>
        </div>
        <div className="sv-spec-card">
          <span className="sv-micro">SUPPLY CHANNEL</span>
          <strong>{active.channel}</strong>
          <small>{active.fulfilment}</small>
        </div>
      </div>

      <div className="sv-meter-row">
        <div className="sv-meter-head">
          <span>Diesel Exhaust Fluid · Quality Assured Sourcing</span>
          <strong>Direct Network</strong>
        </div>
        <div className="sv-meter-track">
          <div className="sv-meter-fill" style={{ width: active.purityWidth }} />
        </div>
      </div>
    </div>
  );
}

function FuelRewardsVisual() {
  return (
    <div className="sv-canvas">
      <div className="sv-fuel-card" aria-hidden="true">
        <div className="sv-fuel-card-sheen" />
        <div className="sv-fuel-card-top">
          <span className="sv-card-brand">
            TRUCK<span>NEX</span>
          </span>
          <span className="sv-card-tier">FLEET REWARDS</span>
        </div>

        <div className="sv-fuel-card-mid">
          <div className="sv-emv-chip">
            <span />
            <span />
            <span />
          </div>
          <Wifi size={18} className="sv-nfc" />
        </div>

        <div className="sv-fuel-card-bottom">
          <div>
            <small>PROGRAM</small>
            <strong>Participating Fuel Partners</strong>
          </div>
          <div className="sv-card-dots">
            <span>POINTS</span>
            <strong>ACTIVE</strong>
          </div>
        </div>
      </div>

      <div className="sv-pills-strip">
        <span>
          <Check size={13} aria-hidden="true" /> Fuel Savings
        </span>
        <span>
          <Check size={13} aria-hidden="true" /> Reward Points
        </span>
        <span>
          <Check size={13} aria-hidden="true" /> Special Partner Offers
        </span>
      </div>
    </div>
  );
}

function FastagVisual() {
  return (
    <div className="sv-canvas">
      <div className="sv-fastag-pass">
        <div className="sv-fastag-top">
          <span className="sv-badge">
            <CreditCard size={13} aria-hidden="true" /> FASTAG FLEET CONSOLE
          </span>
          <span className="sv-live-chip">
            <i /> RECHARGE SUPPORT
          </span>
        </div>

        <div className="sv-fastag-rows">
          <div className="sv-fastag-row">
            <div>
              <strong>FASTag Assistance</strong>
              <small>Issuance, onboarding &amp; fleet tag help</small>
            </div>
            <span className="sv-tag-ok">Supported</span>
          </div>
          <div className="sv-fastag-row">
            <div>
              <strong>Recharge &amp; Top-Up Support</strong>
              <small>Smooth toll transitions across highways</small>
            </div>
            <span className="sv-tag-ok">Ready</span>
          </div>
          <div className="sv-fastag-row">
            <div>
              <strong>Toll Expense Management</strong>
              <small>For individual truck owners &amp; fleets</small>
            </div>
            <span className="sv-tag-amber">Unified View</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsuranceVisual() {
  return (
    <div className="sv-canvas">
      <div className="sv-shield-layout">
        <div className="sv-shield-orb" aria-hidden="true">
          <div className="sv-shield-ring sv-shield-ring-outer" />
          <div className="sv-shield-ring sv-shield-ring-inner" />
          <div className="sv-shield-core">
            <ShieldCheck size={28} strokeWidth={1.7} />
          </div>
        </div>

        <div className="sv-shield-list">
          <span className="sv-micro">AUTHORISED INSURANCE PARTNERS</span>
          <div className="sv-check-row">
            <Check size={15} aria-hidden="true" />
            <div>
              <strong>Commercial Vehicle Policies</strong>
              <small>Explore tailored options for trucks &amp; fleets</small>
            </div>
          </div>
          <div className="sv-check-row">
            <Check size={15} aria-hidden="true" />
            <div>
              <strong>Policy Renewals</strong>
              <small>Stay road-compliant without lapses</small>
            </div>
          </div>
          <div className="sv-check-row">
            <Check size={15} aria-hidden="true" />
            <div>
              <strong>Queries &amp; Claims Assistance</strong>
              <small>Guided partner support when it counts</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DriverNetworkVisual() {
  const profiles = [
    {
      initials: "RK",
      role: "Heavy Multi-Axle Driver",
      scope: "Long-Haul Interstate Corridors",
      badge: "HMV Ready",
    },
    {
      initials: "MS",
      role: "Container & Closed-Body Driver",
      scope: "Industrial Hub & Expressways",
      badge: "Verified Flow",
    },
    {
      initials: "AP",
      role: "Commercial Fleet Operator",
      scope: "Regional & Pan-India Routes",
      badge: "Registration",
    },
  ];

  return (
    <div className="sv-canvas">
      <div className="sv-bar">
        <span className="sv-badge">
          <UserCheck size={13} aria-hidden="true" /> DRIVER NETWORK · ILLUSTRATIVE
        </span>
        <span className="sv-live-chip">
          <i /> HIRING &amp; JOBS
        </span>
      </div>

      <div className="sv-roster">
        {profiles.map((p) => (
          <div key={p.initials} className="sv-roster-row">
            <span className="sv-roster-avatar" aria-hidden="true">
              {p.initials}
            </span>
            <div className="sv-roster-info">
              <strong>{p.role}</strong>
              <small>{p.scope}</small>
            </div>
            <span className="sv-roster-pill">{p.badge}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const BODY_SPECS = [
  {
    id: "open",
    label: "Open Cargo",
    note: "Heavy-duty steel stake deck for bulk commercial freight",
  },
  {
    id: "container",
    label: "Closed Container",
    note: "Weather-sealed high-cube fabrication for protected cargo",
  },
  {
    id: "custom",
    label: "Custom Mod",
    note: "Tailored modifications & specialised commercial builds",
  },
] as const;

function BodyMakerVisual() {
  const [bodyIdx, setBodyIdx] = useState(0);
  const active = BODY_SPECS[bodyIdx];

  return (
    <div className="sv-canvas sv-cad-canvas">
      <div className="sv-bar">
        <span className="sv-badge">CAD · COMMERCIAL BODY FABRICATION</span>
        <div className="sv-seg" role="group" aria-label="Truck body style">
          {BODY_SPECS.map((spec, idx) => (
            <button
              key={spec.id}
              type="button"
              className={`sv-seg-btn ${bodyIdx === idx ? "active" : ""}`}
              onClick={() => setBodyIdx(idx)}
            >
              {spec.label}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 460 148"
        fill="none"
        className="sv-cad-svg"
        role="img"
        aria-label={`Orthographic commercial truck schematic showing ${active.label} configuration`}
      >
        {/* Dimension guide line */}
        <line
          x1="28"
          y1="20"
          x2="314"
          y2="20"
          stroke="rgba(245,158,11,0.45)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line x1="28" y1="14" x2="28" y2="26" stroke="#F59E0B" strokeWidth="1.2" />
        <line x1="314" y1="14" x2="314" y2="26" stroke="#F59E0B" strokeWidth="1.2" />

        {/* Dynamic Cargo Body Superstructure */}
        {active.id === "open" && (
          <g>
            <rect
              x="28"
              y="42"
              width="286"
              height="62"
              rx="3"
              fill="rgba(245,158,11,0.08)"
              stroke="#F59E0B"
              strokeWidth="1.6"
            />
            <line x1="28" y1="62" x2="314" y2="62" stroke="rgba(245,158,11,0.5)" strokeWidth="1.1" />
            <line x1="28" y1="82" x2="314" y2="82" stroke="rgba(245,158,11,0.5)" strokeWidth="1.1" />
            {[74, 122, 170, 218, 266].map((x) => (
              <line
                key={x}
                x1={x}
                y1="42"
                x2={x}
                y2="104"
                stroke="rgba(245,158,11,0.55)"
                strokeWidth="1.2"
              />
            ))}
          </g>
        )}

        {active.id === "container" && (
          <g>
            <rect
              x="28"
              y="30"
              width="286"
              height="74"
              rx="4"
              fill="rgba(245,158,11,0.11)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            {[56, 84, 112, 140, 168, 196, 224, 252, 280].map((x) => (
              <line
                key={x}
                x1={x}
                y1="34"
                x2={x}
                y2="100"
                stroke="rgba(245,158,11,0.28)"
                strokeWidth="1"
              />
            ))}
            <rect
              x="36"
              y="38"
              width="270"
              height="58"
              rx="2"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </g>
        )}

        {active.id === "custom" && (
          <g>
            <path
              d="M28 52 L54 34 L314 34 L314 104 L28 104 Z"
              fill="rgba(245,158,11,0.1)"
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
            <line x1="28" y1="68" x2="314" y2="68" stroke="rgba(245,158,11,0.5)" strokeWidth="1.2" />
            <rect
              x="66"
              y="44"
              width="76"
              height="16"
              rx="2"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.1"
            />
            <rect
              x="160"
              y="44"
              width="134"
              height="16"
              rx="2"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.1"
            />
            <line x1="150" y1="34" x2="150" y2="104" stroke="#F59E0B" strokeWidth="1.3" strokeDasharray="3 3" />
          </g>
        )}

        {/* Chassis Rail */}
        <line
          x1="22"
          y1="108"
          x2="424"
          y2="108"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="2.5"
        />

        {/* Modern Cab-Over Truck Cab */}
        <path
          d="M324 104 L324 46 C324 40 329 36 335 36 L392 36 C401 36 408 42 411 51 L424 82 L424 104 Z"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="1.6"
        />
        {/* Windshield */}
        <path
          d="M378 44 L396 44 L409 73 L378 73 Z"
          fill="rgba(245,158,11,0.14)"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1.2"
        />
        {/* Headlight */}
        <rect x="415" y="88" width="9" height="6" rx="2" fill="#F59E0B" />

        {/* Wheels (Multi-axle) */}
        {[82, 130, 368].map((cx) => (
          <g key={cx}>
            <circle
              cx={cx}
              cy="116"
              r="18"
              fill="#0A0C10"
              stroke="rgba(255,255,255,0.78)"
              strokeWidth="2"
            />
            <circle
              cx={cx}
              cy="116"
              r="8"
              fill="rgba(245,158,11,0.14)"
              stroke="#F59E0B"
              strokeWidth="1.4"
            />
            <circle cx={cx} cy="116" r="2.2" fill="#FFFFFF" />
          </g>
        ))}

        {/* Ground baseline */}
        <line
          x1="14"
          y1="136"
          x2="446"
          y2="136"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
      </svg>

      <div className="sv-cad-footer">
        <span>{active.note}</span>
        <strong>Custom Specs</strong>
      </div>
    </div>
  );
}

function FuelFinanceVisual() {
  const steps = [
    { num: "01", title: "Fleet Eligibility", desc: "For truck owners & fleet operators" },
    { num: "02", title: "Finance Partners", desc: "Connected lending & credit institutions" },
    { num: "03", title: "Fuel & Working Capital", desc: "Keep trucks moving without cash bottlenecks" },
  ];

  return (
    <div className="sv-canvas">
      <div className="sv-bar">
        <span className="sv-badge">
          <Landmark size={13} aria-hidden="true" /> WORKING CAPITAL &amp; CREDIT
        </span>
        <span className="sv-live-chip">
          <i /> FINANCE PARTNERS
        </span>
      </div>

      <div className="sv-finance-steps">
        {steps.map((step) => (
          <div key={step.num} className="sv-finance-step">
            <span className="sv-finance-num">{step.num}</span>
            <strong>{step.title}</strong>
            <small>{step.desc}</small>
          </div>
        ))}
      </div>

      <div className="sv-meter-row">
        <div className="sv-meter-head">
          <span>Fuel Credit &amp; Operational Liquidity Support</span>
          <strong>Eligible Fleets</strong>
        </div>
        <div className="sv-meter-track">
          <div className="sv-meter-fill" style={{ width: "78%" }} />
        </div>
      </div>
    </div>
  );
}

function GpsTrackingVisual() {
  const [corridorIdx, setCorridorIdx] = useState(0);
  const active = CORRIDORS[corridorIdx];
  const origin = active.stops[0];
  const dest = active.stops[active.stops.length - 1];
  const activeStop = active.stops[Math.floor(active.stops.length * 0.58)];

  return (
    <div className="sv-canvas sv-gps-canvas">
      <div className="sv-bar">
        <span className="sv-badge">PAN-INDIA GPS TELEMETRY · ILLUSTRATIVE</span>
        <div className="sv-seg" role="group" aria-label="Sample highway corridors">
          {CORRIDORS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              className={`sv-seg-btn ${corridorIdx === idx ? "active" : ""}`}
              onClick={() => setCorridorIdx(idx)}
            >
              {c.from} → {c.to}
            </button>
          ))}
        </div>
      </div>

      <div className="sv-gps-grid">
        <svg
          viewBox={`0 0 ${MAP.width} ${MAP.height}`}
          className="sv-india-svg"
          role="img"
          aria-label={`India freight corridor map highlighting ${active.from} to ${active.to}`}
        >
          <path
            d={OUTLINE_PATH}
            fill="rgba(255,255,255,0.035)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.4"
          />
          {HIGHWAYS.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="rgba(255,255,255,0.11)"
              strokeWidth="1.2"
            />
          ))}
          <path
            d={active.path}
            fill="none"
            stroke="rgba(245,158,11,0.28)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d={active.path}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {HUBS.map((hub) => (
            <g key={hub.name}>
              <circle cx={hub.x} cy={hub.y} r="3" fill="rgba(255,255,255,0.45)" />
              <text
                x={
                  hub.side === "end"
                    ? hub.x - 9
                    : hub.side === "start"
                      ? hub.x + 9
                      : hub.x
                }
                y={hub.side === "below" ? hub.y + 15 : hub.y + 3}
                textAnchor={
                  hub.side === "end"
                    ? "end"
                    : hub.side === "start"
                      ? "start"
                      : "middle"
                }
                fill="rgba(255,255,255,0.58)"
                fontSize="11.5"
                fontFamily="Geist Mono, monospace"
              >
                {hub.name}
              </text>
            </g>
          ))}
          <circle cx={origin.x} cy={origin.y} r="5" fill="#FFFFFF" />
          <circle cx={dest.x} cy={dest.y} r="5" fill="#F59E0B" />
          <circle cx={activeStop.x} cy={activeStop.y} r="13" fill="rgba(245,158,11,0.24)" />
          <circle cx={activeStop.x} cy={activeStop.y} r="5.5" fill="#F59E0B" stroke="#0A0C10" strokeWidth="2" />
        </svg>

        <div className="sv-gps-telemetry">
          <div className="sv-gps-card">
            <span className="sv-micro">CORRIDOR MONITOR</span>
            <strong>
              {active.from} ⇄ {active.to}
            </strong>
            <small>{active.highway} · via {active.via.join(", ")}</small>
          </div>
          <div className="sv-gps-card">
            <span className="sv-micro">GPS CAPABILITIES</span>
            <strong>Location &amp; Route Monitoring</strong>
            <small>Trip history &amp; fleet visibility via tech partners</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServiceVisual({ serviceId }: { serviceId: string }) {
  switch (serviceId) {
    case "adblue-def-network":
      return <AdBlueVisual />;
    case "fuel-rewards":
      return <FuelRewardsVisual />;
    case "fastag-management":
      return <FastagVisual />;
    case "truck-insurance":
      return <InsuranceVisual />;
    case "driver-network":
      return <DriverNetworkVisual />;
    case "truck-body-maker":
      return <BodyMakerVisual />;
    case "fuel-finance":
      return <FuelFinanceVisual />;
    case "gps-tracking":
      return <GpsTrackingVisual />;
    default:
      return <AdBlueVisual />;
  }
}
