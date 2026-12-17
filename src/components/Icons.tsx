import {
  BadgeIndianRupee,
  Cpu,
  CreditCard,
  Droplets,
  Fuel,
  Landmark,
  Layers,
  Navigation,
  Network,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "../data/content";

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <path d="M9.5 9.5c.4 1.6 2 3.3 3.8 3.9l1.1-.8c.3-.2.7-.2 1 0l1 .6c.3.2.4.6.2.9-.5.9-1.5 1.4-2.5 1.3-2.6-.3-5.2-2.9-5.5-5.5-.1-1 .4-2 1.3-2.5.3-.2.7-.1.9.2l.6 1c.2.3.2.7 0 1l-.9.9Z" />
    </svg>
  );
}

export function ServiceIcon({
  name,
  size = 20,
}: {
  name: ServiceItem["iconName"];
  size?: number;
}) {
  const props = { size, strokeWidth: 1.9, "aria-hidden": true as const };
  switch (name) {
    case "droplets":
      return <Droplets {...props} />;
    case "fuel":
      return <Fuel {...props} />;
    case "credit-card":
      return <CreditCard {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    case "users":
      return <Users {...props} />;
    case "wrench":
      return <Wrench {...props} />;
    case "landmark":
      return <Landmark {...props} />;
    case "navigation":
      return <Navigation {...props} />;
  }
}

export function WhyIcon({
  name,
  size = 22,
}: {
  name:
    | "layers"
    | "badge-indian-rupee"
    | "cpu"
    | "network"
    | "sparkles"
    | "trending-up";
  size?: number;
}) {
  const props = { size, strokeWidth: 1.9, "aria-hidden": true as const };
  switch (name) {
    case "layers":
      return <Layers {...props} />;
    case "badge-indian-rupee":
      return <BadgeIndianRupee {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "network":
      return <Network {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "trending-up":
      return <TrendingUp {...props} />;
  }
}
