import { copy, services } from '../data/mockData';

interface ServicesProps {
  readonly heading: string;
}

export function Services({ heading }: ServicesProps) {
  return (
    <section className="services" id="doing">
      <div className="wrap">
        <span className="sticker">{copy.servicesEyebrow}</span>
        <h2 className="section-title">{heading}</h2>
        <div className="svc-grid">
          {services.map((service) => (
            <div className="svc reveal" key={service.number}>
              <span className="label">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
        <div className="ways reveal">
          <div>
            <span className="label">{copy.waysTitle}</span>
            <p>{copy.waysDescription}</p>
          </div>
          <div>
            <span className="label">{copy.collaborationTitle}</span>
            <p>{copy.collaborationDescription}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
