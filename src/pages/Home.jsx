import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Plus,
  Minus,
  Check,
} from 'lucide-react';
import { MetaTags } from '../components/SEO/MetaTags';
import { Artwork } from '../components/UI/Artwork';
import { ProjectDialog } from '../components/UI/ProjectDialog';
import { InquiryForm } from '../components/UI/InquiryForm';
import { SectionLabel } from '../components/UI/SectionLabel';
import { services, getServiceById } from '../data/services';
import { projects } from '../data/projects';
import { generalFAQs } from '../data/faqs';
import { getRouteSeo, processSteps } from '../data/seo';
import { trackEvent } from '../utils/analytics';

export function Home() {
  const { metadata, structuredData } = getRouteSeo('/');
  const [activeService, setActiveService] = useState(0);
  const [filter, setFilter] = useState('All work');
  const [selected, setSelected] = useState([]);
  const [project, setProject] = useState(null);

  const inquire = (serviceIds) => {
    const names = serviceIds
      .map((id) => getServiceById(id)?.name)
      .filter(Boolean);
    setSelected((prev) => [...new Set([...prev, ...names])]);
  };

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section className="hero" id="home" aria-labelledby="hero-title">
        <img
          className="hero-background"
          src="/images/mountain.jpg"
          alt=""
          fetchPriority="high"
          width="1920"
          height="1280"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow">
            <span className="tiny-square" />
            INDEPENDENT MINDS. EXTRAORDINARY POSSIBILITIES.
          </div>
          <h1 id="hero-title">
            Good ideas deserve
            <br />
            an <em>unforgettable</em> presence.
          </h1>
          <p>
            We turn ambitious brands into brands people remember.
            <br className="desktop-break" /> Through compelling stories,
            thoughtful design and digital experiences that work.
          </p>
          <div className="hero-actions">
            <a
              href="#contact"
              className="button button-lime"
              data-cta="hero-start-project"
              onClick={() => trackEvent('cta_click', { cta: 'hero_start_project' })}
            >
              Let&apos;s create something great <ArrowUpRight size={19} />
            </a>
            <a
              href="#work"
              className="button button-outline"
              data-cta="hero-explore-work"
              onClick={() => trackEvent('cta_click', { cta: 'hero_explore_work' })}
            >
              Explore our work <ArrowDown size={17} />
            </a>
          </div>
          <div className="hero-note">
            One service. A few together. Your entire creative world.
          </div>
        </div>
        <div className="hero-bottom">
          <span>STRATEGY MEETS IMAGINATION</span>
          <a href="#services" aria-label="Scroll to services">
            <ArrowDown size={18} />
          </a>
          <span>MADE WITH PURPOSE. BUILT FOR GROWTH.</span>
        </div>
      </section>

      <div
        className="capabilities-strip"
        aria-label="Our five creative services"
      >
        {services.map((s) => (
          <a key={s.id} href={`/services/${s.id}`}>
            {s.short}
            {s.id === 'web-design' && ' + SEO'}
            <span aria-hidden="true">✳</span>
          </a>
        ))}
      </div>

      <section
        id="services"
        className="section services-section"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <SectionLabel number="01">WHAT WE DO</SectionLabel>
          <div className="section-heading">
            <h2 id="services-heading">
              Your vision.
              <br />
              Our creative <em>range.</em>
            </h2>
            <p>
              From the first impression to the next big move.
              <br />
              Get the expertise you need, all in one creative partner.
            </p>
          </div>
          <div className="services-layout">
            <div className="service-list">
              {services.map((service, i) => (
                <div
                  className={`service-item ${activeService === i ? 'active' : ''}`}
                  key={service.id}
                >
                  <div className="service-heading-row">
                    <h3 className="service-heading">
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
                          {i === 2 && <small>WITH SEO</small>}
                        </span>
                        {activeService === i ? (
                          <Minus size={21} />
                        ) : (
                          <Plus size={21} />
                        )}
                      </button>
                    </h3>
                    <Link
                      className="service-explore"
                      to={`/services/${service.id}`}
                      aria-label={`Explore ${service.short} service details`}
                      title={`Explore ${service.short}`}
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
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
                    <a
                      href="#contact"
                      className="text-link"
                      onClick={() => inquire([service.id])}
                    >
                      Let&apos;s talk{' '}
                      {i === 2 ? 'web design' : service.short.toLowerCase()}{' '}
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="service-visual">
              {activeService === 0 ? (
                <button
                  className="project-image"
                  onClick={() => setProject(projects[0])}
                  aria-label="Watch our cinematic AI video"
                >
                  <Artwork type="ai-video" />
                </button>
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
            </div>
          </div>
          <div className="service-bottom">
            <span>
              You don&apos;t need the whole menu. Just the right ingredients.
            </span>
            <a href="#contact" className="text-link">
              Find your creative fit <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section id="work" className="section work-section" aria-labelledby="work-heading">
        <div className="container">
          <SectionLabel number="02">
            OUR WORK &amp; CREATIVE EXPLORATIONS
          </SectionLabel>
          <div className="section-heading">
            <h2 id="work-heading">
              A glimpse of
              <br />
              what&apos;s <em>possible.</em>
            </h2>
            <p>
              Different worlds. The same attention to detail.
              <br />
              Watch our AI video work and explore independent concepts in
              brand and digital.
            </p>
          </div>
          <div className="work-toolbar">
            <div className="work-filters" aria-label="Filter creative work">
              {['All work', 'Branding', 'Digital', 'Motion'].map((item) => (
                <button
                  key={item}
                  aria-pressed={filter === item}
                  className={filter === item ? 'active' : ''}
                  onClick={() => setFilter(item)}
                >
                  {item}
                  {item === 'All work' && (
                    <span>{String(projects.length).padStart(2, '0')}</span>
                  )}
                </button>
              ))}
            </div>
            <span className="work-note">
              AI VIDEO WORK. CLEARLY LABELLED DESIGN CONCEPTS.
            </span>
          </div>
          <div
            className={`project-grid ${filter !== 'All work' ? 'is-filtered' : ''}`}
          >
            {projects
              .filter((p) => filter === 'All work' || p.category === filter)
              .map((p) => (
                <article
                  className={`project project-${p.visual}`}
                  key={p.id}
                >
                  <button
                    className="project-image"
                    onClick={() => setProject(p)}
                    aria-label={`Explore ${p.brand}: ${p.title}`}
                  >
                    <Artwork type={p.visual} />
                    <span className="project-open">
                      <ArrowUpRight size={23} />
                    </span>
                  </button>
                  <div className="project-caption">
                    <div>
                      <span className="project-client">
                        {p.brand}{' '}
                        <span>
                          / {p.video ? 'AI VIDEO' : 'CONCEPT'}{' '}
                          {String(projects.indexOf(p) + 1).padStart(2, '0')}
                        </span>
                      </span>
                      <h3>
                        <button onClick={() => setProject(p)}>{p.title}</button>
                      </h3>
                      <p>{p.type}</p>
                    </div>
                    <button
                      className="icon-button"
                      aria-label={`Read about ${p.brand}`}
                      onClick={() => setProject(p)}
                    >
                      <ArrowUpRight size={24} />
                    </button>
                  </div>
                </article>
              ))}
          </div>
          <div className="work-end">
            <span>Have something different in mind?</span>
            <a href="#contact" className="text-link">
              We&apos;d love to hear it <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="section about-section" aria-labelledby="about-heading">
        <div className="container">
          <SectionLabel number="03">THE MINDS BEHIND THE WORK</SectionLabel>
          <div className="about-layout">
            <div>
              <h2 id="about-heading">
                Not just a studio.
                <br />
                Your next
                <br />
                <em>creative advantage.</em>
              </h2>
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
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href="#contact" className="text-link">
                Meet your next creative partner <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="section process-section" aria-labelledby="process-heading">
        <div className="container">
          <SectionLabel number="04">HOW WE MAKE IT HAPPEN</SectionLabel>
          <div className="section-heading">
            <h2 id="process-heading">
              Great work.
              <br />
              <em>No guesswork.</em>
            </h2>
            <p>
              A clear path from &ldquo;what if&rdquo; to &ldquo;it&apos;s live.&rdquo;
              <br />
              You&apos;ll always know where we are and what comes next.
            </p>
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
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="trust-section" aria-labelledby="trust-heading">
        <div className="container trust-content">
          <div>
            <SectionLabel>TRUST, EARNED THROUGH THE WORK</SectionLabel>
            <h2 id="trust-heading">
              Your story could be
              <br />
              our next <em>great collaboration.</em>
            </h2>
          </div>
          <div>
            <p>
              We&apos;re building a portfolio of thoughtful partnerships. Verified
              client stories will be shared here as they become available.
            </p>
            <p>
              For now, get to know our approach, explore the concepts and tell
              us what great work means to you.
            </p>
            <a href="#contact" className="text-link">
              Let&apos;s start a conversation <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section id="faq" className="section faq-section" aria-labelledby="faq-heading">
        <div className="container faq-layout">
          <div>
            <SectionLabel number="05">A LITTLE MORE CLARITY</SectionLabel>
            <h2 id="faq-heading">
              Good questions.
              <br />
              <em>Honest answers.</em>
            </h2>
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
            {generalFAQs.map((faq, i) => (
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

      <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
        <div className="container">
          <SectionLabel number="06">LET&apos;S MAKE YOUR NEXT MOVE</SectionLabel>
          <div className="contact-layout">
            <div className="contact-copy">
              <h2 id="contact-heading">
                Something great
                <br />
                starts with
                <br />
                <em>a conversation.</em>
                <span className="contact-star" aria-hidden="true">
                  ✳
                </span>
              </h2>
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

      {project && (
        <ProjectDialog
          project={project}
          onClose={() => setProject(null)}
          inquire={inquire}
        />
      )}
    </>
  );
}