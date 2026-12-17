import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  SERVICE_GROUPS,
  SERVICES,
  WHATSAPP_LINKS,
  type ServiceItem,
} from "../data/content";

const byId = new Map(SERVICES.map((service) => [service.id, service]));

/** One photo per service, in public/images/services/<service id>.jpg. */
const photoFor = (id: string) => `/images/services/${id}.jpg`;

function ServicePhoto({ id }: { id: string }) {
  // A missing photo collapses the frame instead of showing a broken image.
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return (
    <div className="service-photo">
      <img
        src={photoFor(id)}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setMissing(true)}
      />
    </div>
  );
}

function ServiceCard({ service }: { service: ServiceItem }) {
  const titleId = `${service.id}-title`;
  return (
    <article id={service.id} className="service-card" aria-labelledby={titleId}>
      <ServicePhoto id={service.id} />
      <h4 id={titleId}>{service.title}</h4>
      <p>{service.description}</p>
      <a
        className="service-link"
        href={WHATSAPP_LINKS.service(service.title)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Enquire on WhatsApp
        <span className="sr-only"> about {service.title}</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

export default function ServiceGrid() {
  return (
    <div className="service-groups">
      {SERVICE_GROUPS.map((group) => (
        <section
          key={group.id}
          className="service-group"
          data-size={group.serviceIds.length}
          aria-labelledby={`${group.id}-title`}
        >
          <header className="service-group-head">
            <h3 id={`${group.id}-title`}>{group.title}</h3>
            <p>{group.summary}</p>
          </header>
          <div className="service-cards">
            {group.serviceIds.map((id) => {
              const service = byId.get(id);
              return service ? <ServiceCard key={id} service={service} /> : null;
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
