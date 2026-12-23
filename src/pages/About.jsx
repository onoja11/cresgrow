import { Check, ArrowUpRight } from 'lucide-react';
import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { getRouteSeo } from '../data/seo';

export function About() {
  const { metadata, structuredData } = getRouteSeo('/about');

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section
        id="about"
        className="section about-section"
        aria-labelledby="about-heading"
      >
        <div className="container">
          <SectionLabel>THE MINDS BEHIND THE WORK</SectionLabel>
          <div className="about-layout">
            <div>
              <h1 id="about-heading">
                Not just a studio.
                <br />
                Your next
                <br />
                <em>creative advantage.</em>
              </h1>
              <div className="about-mark" aria-hidden="true">
                ✳
                <span>
                  A FRESH PERSPECTIVE.
                  <br />A SHARED AMBITION.
                </span>
              </div>
            </div>
            <div className="about-copy">
              <p className="lead">
                Big-picture thinkers.
                <br />
                Detail-obsessed makers.
              </p>
              <p>
                Cresgrow is an independent creative partner based in Abuja,
                Nigeria, working with ambitious businesses, startups and
                individuals wherever they are.
              </p>
              <p>
                We connect strategy, storytelling and design so your brand
                feels considered at every touchpoint. Whether you&apos;re launching
                something new or rethinking what comes next, we start with
                your goals and build from there.
              </p>
              <div className="values">
                {[
                  [
                    'Thought before execution',
                    'We understand your audience and the problem before choosing the creative direction.',
                  ],
                  [
                    'One connected creative vision',
                    'Your ads, identity and website work together, even when we build them one piece at a time.',
                  ],
                  [
                    'A clear, collaborative process',
                    'Defined deliverables, honest conversations and room for your perspective at every step.',
                  ],
                ].map(([title, text]) => (
                  <div key={title}>
                    <Check size={17} />
                    <div>
                      <h2>{title}</h2>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href="/contact" className="text-link">
                Meet your next creative partner <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}