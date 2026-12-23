import { ArrowUpRight, Check, ArrowRight } from 'lucide-react';
import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { Artwork } from '../components/UI/Artwork';
import { getRouteSeo } from '../data/seo';
import { services } from '../data/services';
import { trackEvent } from '../utils/analytics';

export function ServicePage({ service }) {
  const { metadata, structuredData } = getRouteSeo(`/services/${service.id}`);
  const relatedServices = services.filter((s) => s.id !== service.id);

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section
        className="service-hero section"
        aria-labelledby="service-hero-title"
      >
        <div className="container">
          <div className="service-hero-layout">
            <div className="service-hero-content">
              <SectionLabel>WHAT WE DO</SectionLabel>
              <h1 id="service-hero-title">{service.name}</h1>
              <p className="service-hero-description">{service.description}</p>
              <div className="service-hero-meta">
                <div className="service-deliverables">
                  <h2>What&apos;s included</h2>
                  <ul>
                    {service.details.map((detail) => (
                      <li key={detail}>
                        <Check size={17} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="service-hero-actions">
                <a
                  className="button button-lime"
                  href="/contact"
                  data-cta={`service-${service.id}-start`}
                  onClick={() =>
                    trackEvent('cta_click', { cta: `service_${service.id}` })
                  }
                >
                  Start a project <ArrowUpRight size={19} />
                </a>
                <a className="text-link" href="/services">
                  View all services <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="service-hero-visual">
              <Artwork type={service.visual} />
            </div>
          </div>
        </div>
      </section>

      <section
        className="service-benefits section"
        aria-labelledby="benefits-heading"
      >
        <div className="container">
          <SectionLabel number="01">WHY CHOOSE THIS SERVICE</SectionLabel>
          <div className="section-heading">
            <h2 id="benefits-heading">
              The <em>advantage</em> of working with us
            </h2>
          </div>
          <div className="benefits-grid">
            {service.benefits.map((benefit, i) => (
              <div key={benefit} className="benefit-card">
                <span className="benefit-number">0{i + 1}</span>
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="service-process section"
        aria-labelledby="process-heading"
      >
        <div className="container">
          <SectionLabel number="02">HOW WE WORK</SectionLabel>
          <div className="section-heading">
            <h2 id="process-heading">
              A clear path from <em>concept to delivery</em>
            </h2>
          </div>
          <div className="process-grid">
            {service.process.map((step, i) => {
              const [title, ...rest] = step.split('—');
              return (
                <article key={step} className="process-step">
                  <div className="process-number">
                    <span>0{i + 1}</span>
                    {i === service.process.length - 1 ? (
                      <Check size={20} />
                    ) : (
                      <ArrowRight size={20} />
                    )}
                  </div>
                  <h3>{title.trim()}</h3>
                  <p>{rest.join('—').trim() || step}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="service-faq section"
        aria-labelledby="service-faq-heading"
      >
        <div className="container">
          <SectionLabel number="03">COMMON QUESTIONS</SectionLabel>
          <div className="section-heading">
            <h2 id="service-faq-heading">
              Good questions. <em>Honest answers.</em>
            </h2>
          </div>
          <div className="faq-list">
            {service.faqs.map((faq, i) => (
              <details key={faq.question} name="service-faq">
                <summary>
                  <span className="faq-index">0{i + 1}</span>
                  {faq.question}
                  <svg
                    className="faq-plus"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="related-services section" aria-labelledby="related-heading">
        <div className="container">
          <SectionLabel number="04">EXPLORE MORE</SectionLabel>
          <div className="section-heading">
            <h2 id="related-heading">
              Related <em>services</em>
            </h2>
          </div>
          <div className="related-grid">
            {relatedServices.map((other) => (
              <a
                key={other.id}
                className="related-card"
                href={`/services/${other.id}`}
              >
                <h3>{other.name}</h3>
                <p>{other.description}</p>
                <span>
                  Explore service <ArrowUpRight size={16} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="service-cta section" aria-labelledby="cta-heading">
        <div className="container">
          <div className="cta-content">
            <h2 id="cta-heading">
              Ready to <em>get started?</em>
            </h2>
            <p>
              Tell us about your project and we&apos;ll recommend the right
              approach.
            </p>
            <div className="cta-actions">
              <a className="button button-lime" href="/contact">
                Start a project <ArrowUpRight size={19} />
              </a>
              <a className="text-link" href="/services">
                View all services <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}