import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { InquiryForm } from '../components/UI/InquiryForm';
import { services } from '../data/services';
import { getRouteSeo } from '../data/seo';
import { trackEvent } from '../utils/analytics';

export function Contact() {
  const { metadata, structuredData } = getRouteSeo('/contact');
  const [searchParams] = useSearchParams();

  const initialRequestedServices = () => {
    const serviceParam = searchParams.get('service');
    const servicesParam = searchParams.get('services');
    const requestedNames = [
      ...(serviceParam ? [serviceParam] : []),
      ...(servicesParam ? servicesParam.split(',') : []),
    ];
    return [
      ...new Set(
        requestedNames
          .map((name) => services.find((s) => s.name === name)?.name)
          .filter(Boolean)
      ),
    ];
  };

  const [selected, setSelected] = useState(initialRequestedServices);

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section
        id="contact"
        className="section contact-section"
        aria-labelledby="contact-heading"
      >
        <div className="container">
          <SectionLabel>LET&apos;S MAKE YOUR NEXT MOVE</SectionLabel>
          <div className="contact-layout">
            <div className="contact-copy">
              <h1 id="contact-heading">
                Something great
                <br />
                starts with
                <br />
                <em>a conversation.</em>
                <span className="contact-star" aria-hidden="true">
                  ✳
                </span>
              </h1>
              <p>
                A clear brief or a wild idea. A single service or the whole
                picture. Tell us where you want to go, and let&apos;s work out how
                to get there.
              </p>
              <a
                className="contact-email"
                href="mailto:cresgrow.co@gmail.com"
                onClick={() => trackEvent('contact_click', { method: 'email' })}
              >
                cresgrow.co@gmail.com <ArrowUpRight size={22} />
              </a>
              <div className="contact-location">
                <span className="tiny-square" />
                BASED IN ABUJA, NIGERIA. THINKING BEYOND BORDERS.
              </div>
              <p className="contact-note">
                No pressure. No one-size-fits-all packages.
                <br />
                Just a thoughtful conversation about your business.
              </p>
            </div>
            <InquiryForm selected={selected} setSelected={setSelected} />
          </div>
        </div>
      </section>
    </>
  );
}