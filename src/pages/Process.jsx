import { Check, ArrowRight, ArrowUpRight } from 'lucide-react';
import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { getRouteSeo, processSteps } from '../data/seo';

export function Process() {
  const { metadata, structuredData } = getRouteSeo('/process');

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section
        id="process"
        className="section process-section"
        aria-labelledby="process-heading"
      >
        <div className="container">
          <SectionLabel>HOW WE MAKE IT HAPPEN</SectionLabel>
          <div className="section-heading">
            <div>
              <h1 id="process-heading">
                Great work.
                <br />
                <em>No guesswork.</em>
              </h1>
              <p>
                A clear path from &ldquo;what if&rdquo; to &ldquo;it&apos;s live.&rdquo;
                <br />
                You&apos;ll always know where we are and what comes next.
              </p>
            </div>
          </div>
          <div className="process-grid">
            {processSteps.map((step, i) => (
              <article key={step.title} id={`step-${i + 1}`}>
                <div className="process-number">
                  <span>0{i + 1}</span>
                  {i === processSteps.length - 1 ? (
                    <Check size={20} />
                  ) : (
                    <ArrowRight size={20} />
                  )}
                </div>
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="service-bottom">
            <span>Ready to start your project?</span>
            <a href="/contact" className="text-link">
              Start a conversation <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}