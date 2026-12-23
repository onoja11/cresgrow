import { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { MetaTags } from '../components/SEO/MetaTags';
import { Artwork } from '../components/UI/Artwork';
import { SectionLabel } from '../components/UI/SectionLabel';
import { services } from '../data/services';
import { getRouteSeo } from '../data/seo';
import { trackEvent } from '../utils/analytics';

export function ServicesOverview() {
  const { metadata, structuredData } = getRouteSeo('/services');
  const [activeService, setActiveService] = useState(0);

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section
        id="services"
        className="section services-section"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <SectionLabel>WHAT WE DO</SectionLabel>
          <div className="section-heading">
            <div>
              <h1 id="services-heading">
                Your vision.
                <br />
                Our creative <em>range.</em>
              </h1>
              <p>
                From the first impression to the next big move.
                <br />
                Get the expertise you need, all in one creative partner.
              </p>
            </div>
          </div>
          <div className="services-layout">
            <div className="service-list">
              {services.map((service, i) => (
                <div
                  className={`service-item ${activeService === i ? 'active' : ''}`}
                  key={service.id}
                >
                  <h2 className="service-heading">
                    <button
                      id={`service-trigger-${i}`}
                      aria-expanded={activeService === i}
                      aria-controls={`service-panel-${i}`}
                      onClick={() =>
                        setActiveService(activeService === i ? -1 : i)
                      }
                    >
                      <span className="service-index">0{i + 1}</span>
                      <span>
                        {service.short}
                        {service.id === 'web-design' && <small>WITH SEO</small>}
                      </span>
                      {activeService === i ? (
                        <Minus size={21} />
                      ) : (
                        <Plus size={21} />
                      )}
                    </button>
                  </h2>
                  <div
                    id={`service-panel-${i}`}
                    role="region"
                    aria-labelledby={`service-trigger-${i}`}
                    hidden={activeService !== i}
                    className="service-description"
                  >
                    <p>{service.description}</p>
                    <ul>
                      {service.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    <div className="service-description-links">
                      <a
                        href={`/services/${service.id}`}
                        className="text-link"
                        onClick={() =>
                          trackEvent('service_view_click', {
                            service: service.name,
                          })
                        }
                      >
                        Explore {service.short} <ArrowUpRight size={17} />
                      </a>
                      <a
                        href={`/contact?service=${encodeURIComponent(service.name)}`}
                        className="text-link"
                      >
                        Let&apos;s talk{' '}
                        {service.id === 'web-design'
                          ? 'web design'
                          : service.short.toLowerCase()}{' '}
                        <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="service-visual">
              {activeService >= 0 ? (
                <>
                  {activeService === 0 ? (
                    <Artwork type="ai-video" />
                  ) : (
                    <Artwork
                      key={activeService}
                      type={services[activeService]?.visual || 'cinema'}
                    />
                  )}
                  <div className="visual-caption">
                    <span>IMAGINATION, WITH INTENTION.</span>
                    <span>
                      {activeService === 0
                        ? 'AI VIDEO / 00:43'
                        : `CREATIVE EXPLORATION / 0${Math.max(activeService, 0) + 1}`}
                    </span>
                  </div>
                </>
              ) : (
                <Artwork type="cinema" />
              )}
            </div>
          </div>
          <div className="service-bottom">
            <span>
              You don&apos;t need the whole menu. Just the right ingredients.
            </span>
            <a href="/contact" className="text-link">
              Find your creative fit <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}