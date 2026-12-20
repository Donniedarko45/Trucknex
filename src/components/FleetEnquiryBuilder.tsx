import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy, RotateCcw } from "lucide-react";
import { ServiceIcon, WhatsAppIcon } from "./Icons";
import {
  buildWhatsAppUrl,
  SERVICE_SHORT,
  SERVICES,
} from "../data/content";

const FLEET_SIZES = ["1–5", "6–25", "26–100", "100+"] as const;
type FleetSize = (typeof FLEET_SIZES)[number];

function formatList(items: readonly string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function buildFleetMessage(
  selectedIds: readonly string[],
  fleetSize: FleetSize | null,
): string {
  const selectedTitles = SERVICES.filter((service) =>
    selectedIds.includes(service.id),
  ).map((service) => service.title);

  if (selectedTitles.length === 0 && !fleetSize) {
    return "Hello TRUCKNEX team, I would like to know more about your trucking services.";
  }

  const fleetPart = fleetSize
    ? `I operate a fleet of ${fleetSize} trucks and `
    : "";
  const servicePart =
    selectedTitles.length > 0
      ? `would like to enquire about ${formatList(selectedTitles)}.`
      : "would like to know more about your trucking services.";

  return `Hello TRUCKNEX team, ${fleetPart}${servicePart}`;
}

export default function FleetEnquiryBuilder() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [fleetSize, setFleetSize] = useState<FleetSize | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleFleetSize = (size: FleetSize) => {
    setFleetSize((prev) => (prev === size ? null : size));
  };

  const hasSelection = selectedIds.length > 0 || fleetSize !== null;
  const message = buildFleetMessage(selectedIds, fleetSize);
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(message);
      } else {
        const helper = document.createElement("textarea");
        helper.value = message;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="enquiry-builder">
      <div className="builder-block">
        <div className="builder-label-row">
          <span id="builder-services-label" className="builder-label">
            1. Select services you need
          </span>
          {hasSelection ? (
            <button
              type="button"
              className="builder-reset"
              onClick={() => {
                setSelectedIds([]);
                setFleetSize(null);
              }}
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset
            </button>
          ) : (
            <span className="builder-hint">Optional · multi-select</span>
          )}
        </div>

        <div
          className="builder-chips"
          role="group"
          aria-labelledby="builder-services-label"
        >
          {SERVICES.map((service) => {
            const pressed = selectedIds.includes(service.id);
            return (
              <button
                key={service.id}
                type="button"
                className="builder-chip"
                aria-pressed={pressed}
                onClick={() => toggleService(service.id)}
              >
                <ServiceIcon name={service.iconName} size={15} />
                <span>{SERVICE_SHORT[service.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="builder-block">
        <div className="builder-label-row">
          <span id="builder-fleet-label" className="builder-label">
            2. Fleet size
          </span>
          <span className="builder-hint">Trucks</span>
        </div>

        <div
          className="builder-sizes"
          role="group"
          aria-labelledby="builder-fleet-label"
        >
          {FLEET_SIZES.map((size) => {
            const pressed = fleetSize === size;
            return (
              <button
                key={size}
                type="button"
                className="builder-size"
                aria-pressed={pressed}
                onClick={() => toggleFleetSize(size)}
              >
                <span className="builder-size-value">{size}</span>
                <span className="builder-size-unit">trucks</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="builder-preview" aria-live="polite">
        <div className="builder-preview-head">
          <span className="builder-preview-label">
            WhatsApp message preview
          </span>
          <button
            type="button"
            className="builder-copy"
            data-copied={copied ? "true" : undefined}
            aria-label={
              copied ? "Message copied to clipboard" : "Copy enquiry message"
            }
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
        <p className="builder-preview-text">{message}</p>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary btn-lg builder-submit"
      >
        <WhatsAppIcon size={18} />
        <span>Send Enquiry on WhatsApp</span>
        <ArrowRight size={18} aria-hidden="true" />
      </a>
    </div>
  );
}
