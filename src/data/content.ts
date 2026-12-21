export const CONTACT = {
  companyName: "TRUCKNEX Technology Private Limited",
  brandUpper: "TRUCKNEX",
  taglineHindi: "TRUCKING KI NEXT GENERATION",
  positioning: "India's Next-Generation Trucking & Mobility Platform",
  motto: "Drive Smarter. Save More. Grow Faster.",
  focusLine: "Less Hassle. Better Connectivity. Smarter Trucking.",
  phoneDisplay: "+91 93000 00946",
  phoneHref: "tel:+919300000946",
  whatsappNumber: "919300000946",
  infoEmail: "info@trucknex.in",
  infoEmailHref:
    "mailto:info@trucknex.in?subject=TRUCKNEX%20General%20Enquiry",
  salesEmail: "sales@trucknex.in",
  salesEmailHref:
    "mailto:sales@trucknex.in?subject=TRUCKNEX%20Sales%20Enquiry",
  email: "manish.sharmahp9@gmail.com",
  emailHref:
    "mailto:manish.sharmahp9@gmail.com?subject=TRUCKNEX%20Platform%20Enquiry",
  emails: [
    {
      label: "General Enquiries",
      address: "info@trucknex.in",
      href: "mailto:info@trucknex.in?subject=TRUCKNEX%20General%20Enquiry",
      accent: "solar",
    },
    {
      label: "Sales Enquiries",
      address: "sales@trucknex.in",
      href: "mailto:sales@trucknex.in?subject=TRUCKNEX%20Sales%20Enquiry",
      accent: "solar",
    },
    {
      label: "Direct Desk",
      address: "manish.sharmahp9@gmail.com",
      href: "mailto:manish.sharmahp9@gmail.com?subject=TRUCKNEX%20Platform%20Enquiry",
      accent: "cyan",
    },
  ],
  websiteStatus: "Coming Soon",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINKS = {
  general: buildWhatsAppUrl(
    "Hello TRUCKNEX team, I would like to know more about your trucking services.",
  ),
  partner: buildWhatsAppUrl(
    "Hello TRUCKNEX team, I am interested in partnering with TRUCKNEX.",
  ),
  partnerCategory: (category: string) =>
    buildWhatsAppUrl(
      `Hello TRUCKNEX team, we represent ${category} and would like to join the TRUCKNEX partner network.`,
    ),
  service: (serviceTitle: string) =>
    buildWhatsAppUrl(
      `Hello TRUCKNEX team, I would like to enquire about ${serviceTitle}.`,
    ),
};

export const HERO_CONTENT = {
  eyebrow: "TRUCKING KI NEXT GENERATION",
  positioning: "India's Next-Generation Trucking & Mobility Platform",
  headlineLine1: "One platform.",
  headlineAccent: "Every trucking need.",
  leadParagraph:
    "TRUCKNEX is building a smarter and more connected trucking ecosystem for India. Our goal is to bring essential trucking services together on one platform, helping truck owners, transporters, fleet operators and drivers simplify their everyday operations.",
  secondaryParagraph:
    "From fuel savings and rewards to FASTag management, insurance, driver services, GPS tracking and finance solutions, TRUCKNEX aims to make trucking more efficient, accessible and business-friendly.",
  motto: "Drive Smarter. Save More. Grow Faster.",
};

export const TRACTION_CONTENT = {
  eyebrow: "01 / ALREADY MOVING INDIA'S FLEETS",
  title: "Already moving India's fleets",
  subtitle:
    "Empowering Transporters Across India with AdBlue, FASTag and Working Capital Solutions.",
  description:
    "We are building a connected trucking ecosystem that helps transporters simplify operations, access essential services and explore better business opportunities.",
  stats: [
    {
      index: "METRIC 01",
      value: "35,000+",
      label: "Vehicles Onboarded",
      detail: "Growing our connected trucking network across India.",
    },
    {
      index: "METRIC 02",
      value: "500+",
      label: "Transporters Trust Us",
      detail:
        "We are building a connected trucking ecosystem that helps transporters simplify operations, access essential services and explore better business opportunities.",
    },
    {
      index: "METRIC 03",
      value: "08",
      label: "Essential Trucking Services",
      detail:
        "AdBlue / DEF, Fuel Rewards, FASTag, Insurance, Driver Network, Truck Body Maker, Fuel Finance & GPS Tracking.",
    },
  ],
};

export type ServiceItem = {
  number: string;
  id: string;
  title: string;
  tag: string;
  description: string;
  iconName:
    | "droplets"
    | "fuel"
    | "credit-card"
    | "shield"
    | "users"
    | "wrench"
    | "landmark"
    | "navigation";
  telemetry: {
    moduleName: string;
    moduleSub: string;
    chip: string;
    metrics: [
      { label: string; value: string },
      { label: string; value: string },
      { label: string; value: string },
    ];
    trackLabel: string;
    trackStatus: string;
    highlights: [string, string, string];
    showRouteVisual?: boolean;
  };
};

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    id: "adblue-def-network",
    title: "AdBlue / DEF Network",
    tag: "Active",
    description:
      "Access quality AdBlue (Diesel Exhaust Fluid) at attractive prices through our service network. We aim to connect truck operators with suppliers for convenient sourcing, bulk enquiries and delivery options.",
    iconName: "droplets",
    telemetry: {
      moduleName: "AdBlue / DEF Supply Network",
      moduleSub: "DIESEL EXHAUST FLUID SOURCING",
      chip: "Active Network",
      metrics: [
        { label: "Sourcing", value: "Verified Suppliers" },
        { label: "Enquiries", value: "Retail & Bulk" },
        { label: "Fulfilment", value: "Delivery Options" },
      ],
      trackLabel: "Direct supplier sourcing at attractive prices",
      trackStatus: "OPEN FOR ENQUIRY",
      highlights: ["Quality AdBlue / DEF", "Bulk Enquiries", "Delivery Support"],
    },
  },
  {
    number: "02",
    id: "fuel-rewards",
    title: "Fuel Rewards",
    tag: "Savings",
    description:
      "Make every fuel purchase more rewarding. Explore fuel savings opportunities, reward points, special offers and benefits through participating fuel partners.",
    iconName: "fuel",
    telemetry: {
      moduleName: "Fuel Rewards Program",
      moduleSub: "PARTICIPATING FUEL PARTNERS",
      chip: "Savings",
      metrics: [
        { label: "Benefits", value: "Fuel Savings" },
        { label: "Accrual", value: "Reward Points" },
        { label: "Access", value: "Special Offers" },
      ],
      trackLabel: "Rewards & benefits through participating partners",
      trackStatus: "PARTNER NETWORK",
      highlights: ["Fuel Savings", "Reward Points", "Partner Offers"],
    },
  },
  {
    number: "03",
    id: "fastag-management",
    title: "FASTag Management",
    tag: "Active",
    description:
      "Simplify your toll-related needs with FASTag assistance, recharge support and toll expense management solutions for individual truck owners and fleet operators.",
    iconName: "credit-card",
    telemetry: {
      moduleName: "FASTag Toll Console",
      moduleSub: "INDIVIDUAL & FLEET TOLLS",
      chip: "Active Network",
      metrics: [
        { label: "Support", value: "FASTag Assist" },
        { label: "Balance", value: "Recharge Support" },
        { label: "Control", value: "Toll Tracking" },
      ],
      trackLabel: "Streamlined toll management for fleets & owners",
      trackStatus: "FLEET READY",
      highlights: ["FASTag Assistance", "Recharge Support", "Toll Expense Control"],
    },
  },
  {
    number: "04",
    id: "truck-insurance",
    title: "Truck Insurance",
    tag: "Partners",
    description:
      "Explore commercial vehicle insurance options, policy renewals and assistance with insurance-related queries and claims through authorised insurance partners.",
    iconName: "shield",
    telemetry: {
      moduleName: "Commercial Vehicle Cover",
      moduleSub: "AUTHORISED INSURANCE PARTNERS",
      chip: "Authorised Partners",
      metrics: [
        { label: "Options", value: "Vehicle Policies" },
        { label: "Continuity", value: "Policy Renewals" },
        { label: "Guidance", value: "Claims Support" },
      ],
      trackLabel: "Commercial coverage & claims query assistance",
      trackStatus: "PARTNER ASSISTED",
      highlights: ["Insurance Options", "Policy Renewals", "Claims Assistance"],
    },
  },
  {
    number: "05",
    id: "driver-network",
    title: "Driver Network",
    tag: "Network",
    description:
      "Connect truck owners and transporters with potential drivers. Our driver network aims to simplify driver registration, recruitment and job opportunities in the transportation sector.",
    iconName: "users",
    telemetry: {
      moduleName: "Driver Connection Hub",
      moduleSub: "REGISTRATION & RECRUITMENT",
      chip: "Driver Network",
      metrics: [
        { label: "Drivers", value: "Easy Registration" },
        { label: "Fleets", value: "Driver Hiring" },
        { label: "Sector", value: "Job Opportunities" },
      ],
      trackLabel: "Connecting transporters with potential drivers",
      trackStatus: "NETWORK GROWING",
      highlights: ["Driver Registration", "Fleet Recruitment", "Transport Jobs"],
    },
  },
  {
    number: "06",
    id: "truck-body-maker",
    title: "Truck Body Maker",
    tag: "Custom",
    description:
      "Find truck body manufacturers and fabrication service providers for customised truck body solutions, modifications and commercial vehicle requirements.",
    iconName: "wrench",
    telemetry: {
      moduleName: "Fabrication Directory",
      moduleSub: "COMMERCIAL BODY SOLUTIONS",
      chip: "Fabrication",
      metrics: [
        { label: "Network", value: "Body Makers" },
        { label: "Build", value: "Custom Solutions" },
        { label: "Upgrades", value: "Modifications" },
      ],
      trackLabel: "Custom commercial bodies & fabrication providers",
      trackStatus: "CUSTOM SPECS",
      highlights: [
        "Body Manufacturers",
        "Custom Fabrication",
        "Vehicle Modifications",
      ],
    },
  },
  {
    number: "07",
    id: "fuel-finance",
    title: "Fuel Finance",
    tag: "Active",
    description:
      "Explore fuel credit and working capital solutions designed for eligible truck owners and fleet operators through our finance partners.",
    iconName: "landmark",
    telemetry: {
      moduleName: "Working Capital Desk",
      moduleSub: "ELIGIBLE FLEET OPERATORS",
      chip: "Working Capital",
      metrics: [
        { label: "Liquidity", value: "Fuel Credit" },
        { label: "Growth", value: "Working Capital" },
        { label: "Access", value: "Finance Partners" },
      ],
      trackLabel: "Credit & working capital for eligible operators",
      trackStatus: "PARTNER LENDERS",
      highlights: ["Fuel Credit", "Working Capital", "Finance Partners"],
    },
  },
  {
    number: "08",
    id: "gps-tracking",
    title: "GPS Tracking",
    tag: "Visibility",
    description:
      "Improve fleet visibility with GPS-based solutions offering vehicle location tracking, route monitoring, trip history and fleet management features through technology partners.",
    iconName: "navigation",
    telemetry: {
      moduleName: "Fleet Visibility Console",
      moduleSub: "GPS TECHNOLOGY PARTNERS",
      chip: "Fleet Visibility",
      metrics: [
        { label: "Location", value: "Live Tracking" },
        { label: "Corridors", value: "Route Monitor" },
        { label: "Records", value: "Trip History" },
      ],
      trackLabel: "Location tracking, route monitoring & trip history",
      trackStatus: "TECH PARTNERS",
      highlights: ["Location Tracking", "Route Monitoring", "Trip History"],
      showRouteVisual: true,
    },
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    tag: "ALL-IN-ONE",
    title: "One-Stop Platform",
    description: "Multiple trucking services accessible through one platform.",
    iconName: "layers" as const,
  },
  {
    number: "02",
    tag: "SAVINGS",
    title: "Cost-Saving Opportunities",
    description: "Discover ways to manage fuel and operational expenses.",
    iconName: "badge-indian-rupee" as const,
  },
  {
    number: "03",
    tag: "TECHNOLOGY",
    title: "Technology Driven",
    description:
      "Smart digital solutions for modern transportation businesses.",
    iconName: "cpu" as const,
  },
  {
    number: "04",
    tag: "NETWORK",
    title: "Connected Network",
    description:
      "Access service providers and business partners across the trucking ecosystem.",
    iconName: "network" as const,
  },
  {
    number: "05",
    tag: "CONVENIENCE",
    title: "Business Convenience",
    description: "Simplify everyday trucking requirements.",
    iconName: "sparkles" as const,
  },
  {
    number: "06",
    tag: "GROWTH",
    title: "Growth Opportunities",
    description:
      "Build stronger connections across India's transport industry.",
    iconName: "trending-up" as const,
  },
];

export const PARTNER_CONTENT = {
  eyebrow: "05 / PARTNER WITH US",
  sectionTitle: "Let's build the future of trucking together!",
  intro:
    "TRUCKNEX welcomes partnerships with businesses and service providers across the transportation and mobility industry.",
  closing:
    "Join the TRUCKNEX partner network and explore opportunities to grow your business, expand your reach and connect with the Indian trucking community.",
  tagline: "Your Network. Your Growth. Our Partnership.",
  invitees: [
    "Fuel Stations and Fuel Suppliers",
    "AdBlue / DEF Suppliers",
    "Insurance Companies and Insurance Advisors",
    "FASTag Service Providers",
    "GPS Tracking Companies",
    "Finance and Lending Institutions",
    "Driver Recruitment Agencies",
    "Truck Body Manufacturers",
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: "04 / ABOUT US",
  title: "Transforming the future of Indian trucking",
  paragraphs: [
    "TRUCKNEX Technology Private Limited is a technology-driven trucking and mobility platform focused on bringing convenience, connectivity and innovation to India's transportation industry.",
    "We understand the everyday challenges faced by truck owners and transport businesses, including rising fuel costs, toll expenses, driver availability, vehicle insurance, financing and fleet management.",
    "Our vision is to connect these essential services through one integrated platform, making it easier for customers to discover services, connect with service providers and explore new business opportunities.",
  ],
  vision: {
    label: "OUR VISION",
    title: "Leading Digital Trucking Platform",
    text: "To become one of India's leading digital platforms for trucking, transportation and mobility services.",
  },
  mission: {
    label: "OUR MISSION",
    title: "Simplifying the Trucking Ecosystem",
    text: "To simplify the trucking ecosystem through technology, reliable service networks and customer-focused solutions.",
  },
};

export const COMMITMENT_CONTENT = {
  eyebrow: "06 / OUR COMMITMENT",
  statement:
    "At TRUCKNEX, we believe the future of transportation lies in technology, collaboration and customer convenience.",
  supporting:
    "We are committed to building a platform that brings truck owners, drivers, transporters and service providers closer together.",
  focusIntro: "Our focus is simple",
  pillars: ["Less Hassle.", "Better Connectivity.", "Smarter Trucking."],
};

/** Short names for compact navigation (hero rail, footer). */
export const SERVICE_SHORT: Record<string, string> = {
  "adblue-def-network": "AdBlue / DEF",
  "fuel-rewards": "Fuel Rewards",
  "fastag-management": "FASTag",
  "truck-insurance": "Insurance",
  "driver-network": "Drivers",
  "truck-body-maker": "Body Maker",
  "fuel-finance": "Fuel Finance",
  "gps-tracking": "GPS Tracking",
};

/** The eight services grouped by the job they do for a fleet. */
export const SERVICE_GROUPS = [
  {
    id: "running-costs",
    title: "Cut running costs",
    summary: "Fuel, AdBlue, tolls and working capital.",
    serviceIds: [
      "adblue-def-network",
      "fuel-rewards",
      "fastag-management",
      "fuel-finance",
    ],
  },
  {
    id: "protect-track",
    title: "Protect and track",
    summary: "Cover for every vehicle, visibility on every trip.",
    serviceIds: ["truck-insurance", "gps-tracking"],
  },
  {
    id: "drivers-vehicles",
    title: "Drivers and vehicles",
    summary: "The people and the bodies that keep trucks earning.",
    serviceIds: ["driver-network", "truck-body-maker"],
  },
] as const;

export const PROOF_STATS = [
  {
    value: "35,000+",
    label: "Vehicles onboarded",
    detail: "A connected trucking network growing across India.",
  },
  {
    value: "500+",
    label: "Transporters trust us",
    detail: "Transport businesses already working with TRUCKNEX.",
  },
  {
    value: "08",
    label: "Essential services",
    detail: "From AdBlue and FASTag to insurance, drivers and finance.",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    title: "Message us on WhatsApp",
    text: "Tell us about your trucks and what you need, whether that is AdBlue, FASTag, insurance, finance, drivers or anything else on this page.",
  },
  {
    title: "We bring in the right partner",
    text: "Our team connects you with suppliers, insurers, lenders and technology partners from the TRUCKNEX network.",
  },
  {
    title: "Run with less hassle",
    text: "One contact for every trucking need, so you spend less time chasing vendors and more time on the road.",
  },
] as const;

