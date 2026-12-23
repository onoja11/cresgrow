import { ArrowUpRight, Plus } from 'lucide-react';
import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { generalFAQs, getFAQsByService } from '../data/faqs';
import { services } from '../data/services';
import { getRouteSeo } from '../data/seo';
import { trackEvent } from '../utils/analytics';

export function FAQ() {
  const { metadata, structuredData } = getRouteSeo('/faq');
  const allFAQs = [
    ...generalFAQs,
    ...services.flatMap((s) => getFAQsByService(s.id)),
  ];

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section
        id="faq"
        className="section faq-section"
        aria-labelledby="faq-heading"
      >
        <div className="container faq-layout">
          <div>
            <SectionLabel>A LITTLE MORE CLARITY</SectionLabel>
            <h1 id="faq-heading">
              Good questions.
              <br />
              <em>Honest answers.</em>
            </h1>
            <p>Something else on your mind?</p>
            <a
              href="mailto:cresgrow.co@gmail.com"
              className="text-link"
              onClick={() => trackEvent('contact_click', { method: 'email' })}
            >
              Ask us directly <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="faq-list">
            {allFAQs.map((faq, i) => (
              <details key={faq.question} name="faq">
                <summary>
                  <span className="faq-index">0{i + 1}</span>
                  {faq.question}
                  <Plus className="faq-plus" size={18} />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}