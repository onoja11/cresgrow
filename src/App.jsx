import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  Plus,
  Minus,
  Menu,
  X,
  Check,
  LoaderCircle,
  Play,
} from "lucide-react";
import "./App.css";

const socialLinks = [
  ["Instagram", import.meta.env.VITE_INSTAGRAM_URL],
  ["LinkedIn", import.meta.env.VITE_LINKEDIN_URL],
  ["X", import.meta.env.VITE_X_URL],
].filter(([, url]) => {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
});

const services = [
  {
    name: "Cinematic AI Ads",
    short: "Cinematic AI Ads",
    description:
      "Turn your message into a story worth watching. We bring strategy, cinematic art direction and AI production together to create distinctive ads that make your brand memorable.",
    details: [
      "Creative direction & scripting",
      "AI visuals & cinematic editing",
      "Platform-ready ad formats",
    ],
    visual: "ai-video",
  },
  {
    name: "UGC Ads",
    short: "UGC Ads",
    description:
      "Feel-native creative that starts a conversation. From the first hook to the final call to action, we shape authentic, relatable, product-led stories around the people you want to reach.",
    details: [
      "Concepts, hooks & scripts",
      "Creator-style storytelling",
      "Creative variations for testing",
    ],
    visual: "ugc",
  },
  {
    name: "Web & Landing Page Design with SEO",
    short: "Web & Landing Pages",
    description:
      "A beautiful website should work as hard as you do. We design and build responsive websites and landing pages with clear journeys, fast performance and a strong SEO foundation.",
    details: [
      "UX strategy & responsive design",
      "Development & technical SEO",
      "Conversion-focused landing pages",
    ],
    visual: "web",
  },
  {
    name: "Graphic Design",
    short: "Graphic Design",
    description:
      "Make every touchpoint feel unmistakably yours. Thoughtful layouts, confident typography and purposeful visuals bring clarity and consistency to your marketing.",
    details: [
      "Campaign & social creative",
      "Presentations & marketing materials",
      "Digital & print-ready artwork",
    ],
    visual: "graphic",
  },
  {
    name: "Branding",
    short: "Branding",
    description:
      "Find your point of difference, then make it visible. We translate what your business stands for into a clear strategy and a cohesive identity that grows with you.",
    details: [
      "Brand strategy & positioning",
      "Logo & visual identity",
      "Brand guidelines & rollout",
    ],
    visual: "brand",
  },
];
const projects = [
  {
    title: "A product story, brought to life.",
    brand: "CRESGROW",
    category: "Motion",
    type: "AI video · Product storytelling · 43 seconds",
    visual: "ai-video",
    video: "/videos/video1.mp4",
    services: [0],
    summary:
      "An example of our AI video work featuring Tangem. Cinematic product close-ups, atmospheric lighting and a clear visual sequence turn a product into a story worth watching.",
    deliverables:
      "The film moves from an early crypto desk setup and handwritten recovery phrases to close-ups of a Tangem card, a card-and-phone interaction and a final product shot.",
  },
  {
    title: "A little closer to nature.",
    brand: "FORME",
    category: "Branding",
    type: "Brand identity · Packaging · Graphic design",
    visual: "forme",
    services: [4, 3],
    summary:
      "An independent skincare identity exploration built around a simple idea: less, but considered. A restrained palette, generous typography and tactile packaging create a quiet, distinctive shelf presence.",
    deliverables:
      "Identity direction, packaging studies and campaign art direction.",
  },
  {
    title: "Spaces with a point of view.",
    brand: "STILL STUDIO",
    category: "Digital",
    type: "Web design · Art direction · SEO structure",
    visual: "still",
    services: [2],
    summary:
      "A website concept for an architecture studio. An image-led layout gives the spaces room to speak, while clear project navigation and a direct inquiry journey help visitors take the next step.",
    deliverables:
      "Responsive homepage direction, project layout and content hierarchy.",
  },
];
const faqs = [
  [
    "Can I book just one service?",
    "Absolutely. Come to us for a single ad, a brand identity or a landing page. You can also combine services or bring us in as your creative partner for a complete launch. We build the scope around what you actually need.",
  ],
  [
    "How much does a project cost?",
    "Every project is scoped individually. Pricing depends on the deliverables, complexity and timeline. Share your brief and an optional budget range; we’ll recommend an approach and provide a clear proposal before work begins.",
  ],
  [
    "How long will my project take?",
    "Timing depends on the scope and how quickly feedback and content are available. A focused design task is different from a complete brand and website. We agree on milestones and a delivery schedule in your proposal. Tell us if you have a launch date in mind.",
  ],
  [
    "What if I don’t have a finished brief?",
    "That’s a good place to start. Tell us about your business, who you want to reach and what you want to change. We’ll help clarify the goals, priorities and creative direction during discovery.",
  ],
  [
    "How do feedback and revisions work?",
    "We share work at agreed checkpoints so you can give consolidated feedback before we move forward. Your proposal sets out the revision rounds, approvals and what happens if the scope changes.",
  ],
  [
    "Do you work with businesses outside Nigeria?",
    "Yes. We can collaborate remotely with businesses, startups and individuals. We agree on communication channels, meeting times and a shared feedback process at the start.",
  ],
  [
    "What happens after delivery?",
    "You receive the final deliverables and handover agreed in your scope. For websites, we explain how to manage the essentials. Ongoing creative support, maintenance or future campaigns can be scoped separately.",
  ],
];
function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Cresgrow home">
      <span className="brand-symbol" aria-hidden="true">
        ✳
      </span>
      cresgrow<span className="brand-period">.</span>
    </a>
  );
}
function SectionLabel({ children, number }) {
  return (
    <div className="eyebrow">
      <span className="tiny-square" />
      {children}
      {number && <span className="section-number">/{number}</span>}
    </div>
  );
}

function Artwork({ type }) {
  if (type === "ai-video")
    return (
      <div className="artwork art-ai-video">
        <img
          src="/images/ai-video-poster.jpg"
          alt="Close-up of a Tangem card from Cresgrow’s AI video"
          width="640"
          height="360"
          loading="lazy"
        />
        <span className="art-caption">CRESGROW / CINEMATIC AI VIDEO</span>
        <span className="video-play">
          <Play size={23} fill="currentColor" />
          <span>Watch the film</span>
        </span>
        <span className="art-bottom">A PRODUCT STORY, BROUGHT TO LIFE.</span>
        <span className="concept-label">00:43 / AI VIDEO</span>
      </div>
    );
  if (type === "forme" || type === "brand")
    return (
      <div
        className="artwork art-forme"
        role="img"
        aria-label="FORME skincare identity concept"
      >
        <span className="art-caption">FORME / DAILY ESSENTIALS</span>
        <div className="forme-word">
          forme<span>®</span>
        </div>
        <div className="product-scene">
          <div className="product-box">
            <span>forme</span>
            <small>
              GOOD BY NATURE.
              <br />
              BETTER BY DESIGN.
            </small>
            <span className="box-bottom">DAILY ESSENTIALS / 01</span>
          </div>
          <div className="product-bottle">
            <div className="bottle-cap" />
            <span>forme</span>
            <small>
              THE DAILY
              <br />
              BALANCE
            </small>
            <i>30 ml / 1 fl oz</i>
          </div>
        </div>
        <span className="art-bottom">LESS, BUT CONSIDERED.</span>
        <span className="concept-label">Identity concept</span>
      </div>
    );
  if (type === "still" || type === "web")
    return (
      <div
        className="artwork art-still"
        role="img"
        aria-label="STILL architecture website concept"
      >
        <div className="browser-frame">
          <div className="browser-nav">
            <strong>
              STILL<span>®</span>
            </strong>
            <span>Spaces. Stories. Studio.</span>
            <ArrowUpRight size={13} />
          </div>
          <div className="still-copy">
            Spaces for
            <br />
            <em>the way we live.</em>
          </div>
          <div className="architecture">
            <div className="arch-window" />
            <div className="arch-plinth" />
            <div className="arch-vase" />
          </div>
          <div className="browser-bottom">
            <span>CONSIDERED SPACES. LASTING IMPRESSIONS.</span>
            <ArrowUpRight size={15} />
          </div>
        </div>
        <span className="concept-label">Website concept</span>
      </div>
    );
  if (type === "graphic")
    return (
      <div
        className="artwork art-graphic"
        role="img"
        aria-label="Typographic poster exploration"
      >
        <span className="art-caption">CRESGROW / POSTER EXPLORATION</span>
        <div className="poster-type">
          GOOD
          <br />
          <em>DESIGN</em>
          <br />
          MOVES
          <br />
          PEOPLE<span>↗</span>
        </div>
        <span className="art-bottom">MAKE EVERY IMPRESSION COUNT.</span>
      </div>
    );
  if (type === "ugc")
    return (
      <div
        className="artwork art-ugc"
        role="img"
        aria-label="FORME creator-style social advertisement concept"
      >
        <span className="art-caption">CREATIVE THAT FEELS HUMAN.</span>
        <div className="phone-frame">
          <div className="phone-top">
            <span className="phone-avatar">f.</span>forme / daily rituals
          </div>
          <div className="ugc-product">
            <span>forme</span>
            <small>THE DAILY BALANCE</small>
          </div>
          <strong>
            My new
            <br />
            daily ritual.
          </strong>
          <span className="phone-cta">Meet your everyday essential ↗</span>
        </div>
        <span className="concept-label">Social ad concept</span>
      </div>
    );
  return (
    <div className="artwork art-offgrid">
      <img
        src="/images/mountain.jpg"
        alt="Dramatic mountain ridge beneath a moody sky"
        loading="lazy"
        width="1920"
        height="1280"
      />
      <span className="art-caption">OFFGRID / AN OUTDOOR CAMPAIGN CONCEPT</span>
      <div className="offgrid-title">
        FEEL
        <br />
        <em>FURTHER.</em>
      </div>
      <span className="art-bottom">LEAVE THE EXPECTED BEHIND. ↗</span>
      <span className="concept-label">Cinematic direction</span>
    </div>
  );
}

function InquiryForm({ selected, setSelected }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const formRef = useRef(null);
  const serviceRef = useRef(null);
  const toggle = (name) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name],
    );
    setError("");
    setStatus("idle");
  };
  async function submit(event) {
    event.preventDefault();
    if (!selected.length) {
      setError("Choose at least one service so we can direct your inquiry.");
      serviceRef.current?.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!data.name.trim() || data.message.trim().length < 20) {
      setError(
        "Please include your name and at least 20 characters about your project.",
      );
      return;
    }
    const payload = { ...data, services: selected };
    setDraft(
      `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "Not provided"}\nServices: ${selected.join(", ")}\nBudget: ${data.budget || "To be discussed"}\n\n${data.message}`,
    );
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error("Delivery unavailable");
      setStatus("success");
      formRef.current.reset();
      setSelected([]);
    } catch {
      setStatus("fallback");
    }
  }
  function downloadBrief() {
    const url = URL.createObjectURL(
      new Blob([draft], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "cresgrow-project-brief.txt";
    link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <form
      ref={formRef}
      onSubmit={submit}
      className="inquiry-form"
      onChange={() => {
        if (status !== "sending") setStatus("idle");
      }}
    >
      <div className="form-row">
        <label>
          Your name <span>*</span>
          <input
            name="name"
            autoComplete="name"
            placeholder="Alex Morgan"
            required
            maxLength={100}
          />
        </label>
        <label>
          Email address <span>*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@yourcompany.com"
            required
            maxLength={254}
          />
        </label>
      </div>
      <label>
        Company or brand <span className="optional">(optional)</span>
        <input
          name="company"
          autoComplete="organization"
          placeholder="What’s your business called?"
          maxLength={150}
        />
      </label>
      <fieldset aria-describedby={error ? "form-error" : undefined}>
        <legend>
          What can we help you with? <span>*</span>
          <small>Choose one or more.</small>
        </legend>
        <div className="service-options">
          {services.map((s, i) => (
            <label
              key={s.name}
              className={`service-option ${selected.includes(s.name) ? "selected" : ""}`}
            >
              <input
                ref={i === 0 ? serviceRef : undefined}
                type="checkbox"
                name="service"
                value={s.name}
                checked={selected.includes(s.name)}
                onChange={() => toggle(s.name)}
              />
              <span>
                {selected.includes(s.name) ? (
                  <Check size={13} />
                ) : (
                  <Plus size={13} />
                )}
                {s.short}
                {i === 2 ? " + SEO" : ""}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Tell us about your project <span>*</span>
        <textarea
          name="message"
          rows={4}
          minLength={20}
          maxLength={5000}
          placeholder="A little about your business, your goals and what you have in mind. Include a launch date if you have one."
          required
        />
      </label>
      <label>
        Project budget <span className="optional">(optional)</span>
        <select name="budget" defaultValue="">
          <option value="">Let’s work it out together</option>
          <option>Under $1,000 USD</option>
          <option>$1,000–$3,000 USD</option>
          <option>$3,000–$5,000 USD</option>
          <option>$5,000–$10,000 USD</option>
          <option>$10,000+ USD</option>
        </select>
      </label>
      <div className="honey" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="form-privacy">
        We’ll use your details only to respond to your inquiry and discuss your
        project.
      </p>
      {error && (
        <p id="form-error" className="form-message error" role="alert">
          {error}
        </p>
      )}
      <button
        className="button button-lime submit-button"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          <>
            Sending your inquiry <LoaderCircle className="spin" size={19} />
          </>
        ) : (
          <>
            Send project inquiry <ArrowUpRight size={20} />
          </>
        )}
      </button>
      <div aria-live="polite" aria-atomic="true">
        {status === "success" && (
          <div className="form-message success">
            <Check size={20} />
            <div>
              <strong>Your inquiry is on its way.</strong>
              <p>
                Thank you for considering Cresgrow. We’ll follow up at the email
                you provided.
              </p>
            </div>
          </div>
        )}
        {status === "fallback" && (
          <div className="form-message fallback">
            <strong>Your brief is ready, but hasn’t been sent.</strong>
            <p>
              Online delivery is currently unavailable. Send your prepared brief
              through your email app, or download it and email
              cresgrow.co@gmail.com.
            </p>
            <div className="fallback-actions">
              <a
                className="text-link"
                href={`mailto:cresgrow.co@gmail.com?subject=${encodeURIComponent("New project inquiry — Cresgrow")}&body=${encodeURIComponent(draft)}`}
              >
                Open email draft <ArrowUpRight size={16} />
              </a>
              <button type="button" onClick={downloadBrief}>
                Download brief
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

function ProjectDialog({ project, onClose, inquire }) {
  const dialog = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  useEffect(() => {
    const previousFocus = document.activeElement;
    const element = dialog.current;
    element.showModal();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = oldOverflow;
      element.close();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="project-title"
    >
      <div className="dialog-content">
        <button
          className="dialog-close icon-button"
          onClick={onClose}
          aria-label="Close project"
        >
          <X />
        </button>
        {project.video ? (
          <video
            className="project-video"
            controls
            playsInline
            preload="metadata"
            poster="/images/ai-video-poster.jpg"
            aria-label="Cresgrow AI video featuring Tangem"
            aria-describedby="video-description"
          >
            <source
              src={project.video}
              type="video/mp4"
              onError={() => setVideoFailed(true)}
            />
            Your browser does not support this video.{" "}
            <a href={project.video}>Open the AI video</a>.
          </video>
        ) : (
          <Artwork type={project.visual} />
        )}
        <div className="dialog-copy">
          {videoFailed && (
            <p role="status">
              The video could not load.{" "}
              <a className="text-link" href={project.video}>
                Open the video directly <ArrowUpRight size={16} />
              </a>
            </p>
          )}
          <div className="eyebrow">
            {project.video
              ? "AI VIDEO / OUR WORK"
              : `INDEPENDENT CONCEPT / ${project.brand}`}
          </div>
          <h2 id="project-title">{project.title}</h2>
          <p>{project.summary}</p>
          <p id={project.video ? "video-description" : undefined}>
            <strong>
              {project.video ? "About the film" : "The exploration"}
            </strong>
            <br />
            {project.deliverables}
          </p>
          {!project.video && (
            <p className="concept-disclaimer">
              Self-initiated creative exploration. Not commissioned client work
              or a claim of campaign results.
            </p>
          )}
          <button
            className="button button-dark"
            onClick={() => {
              inquire(project.services);
              onClose();
              window.location.hash = "contact";
            }}
          >
            Create something like this <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [filter, setFilter] = useState("All work");
  const [selected, setSelected] = useState([]);
  const [project, setProject] = useState(null);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  useEffect(() => {
    if (!menuOpen) return;
    function close(event) {
      if (event.type === "keydown" && event.key === "Escape") {
        setMenuOpen(false);
        menuRef.current?.focus();
      }
      if (
        event.type === "pointerdown" &&
        !navRef.current?.contains(event.target)
      )
        setMenuOpen(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [menuOpen]);
  const inquire = (indexes) =>
    setSelected((prev) => [
      ...new Set([...prev, ...indexes.map((i) => services[i].name)]),
    ]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" ref={navRef}>
        <div className="nav-inner">
          <Brand />
          <nav
            id="main-navigation"
            className={menuOpen ? "nav-links is-open" : "nav-links"}
            aria-label="Main navigation"
          >
            {[
              ["Services", "services"],
              ["Our work", "work"],
              ["About us", "about"],
              ["Our process", "process"],
            ].map(([name, id]) => (
              <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>
                {name}
              </a>
            ))}
            <a
              className="mobile-project"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Start a project <ArrowUpRight size={16} />
            </a>
          </nav>
          <a className="nav-cta" href="#contact">
            Start a project <ArrowUpRight size={17} />
          </a>
          <button
            ref={menuRef}
            className="menu-toggle icon-button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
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
              <a href="#contact" className="button button-lime">
                Let’s create something great <ArrowUpRight size={19} />
              </a>
              <a href="#work" className="button button-outline">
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
          {services.map((s, i) => (
            <a
              key={s.name}
              href="#services"
              onClick={() => setActiveService(i)}
            >
              {s.short}
              {i === 2 && " + SEO"}
              <span aria-hidden="true">✳</span>
            </a>
          ))}
        </div>
        <section id="services" className="section services-section">
          <div className="container">
            <SectionLabel number="01">WHAT WE DO</SectionLabel>
            <div className="section-heading">
              <h2>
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
                    className={`service-item ${activeService === i ? "active" : ""}`}
                    key={service.name}
                  >
                    <h3>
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
                        onClick={() => inquire([i])}
                      >
                        Let’s talk{" "}
                        {i === 2 ? "web design" : service.short.toLowerCase()}{" "}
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
                    type={services[activeService]?.visual || "cinema"}
                  />
                )}
                <div className="visual-caption">
                  <span>IMAGINATION, WITH INTENTION.</span>
                  <span>
                    {activeService === 0
                      ? "AI VIDEO / 00:43"
                      : `CREATIVE EXPLORATION / 0${Math.max(activeService, 0) + 1}`}
                  </span>
                </div>
              </div>
            </div>
            <div className="service-bottom">
              <span>
                You don’t need the whole menu. Just the right ingredients.
              </span>
              <a href="#contact" className="text-link">
                Find your creative fit <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
        <section id="work" className="section work-section">
          <div className="container">
            <SectionLabel number="02">
              OUR WORK & CREATIVE EXPLORATIONS
            </SectionLabel>
            <div className="section-heading">
              <h2>
                A glimpse of
                <br />
                what’s <em>possible.</em>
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
                {["All work", "Branding", "Digital", "Motion"].map((item) => (
                  <button
                    key={item}
                    aria-pressed={filter === item}
                    className={filter === item ? "active" : ""}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                    {item === "All work" && (
                      <span>{String(projects.length).padStart(2, "0")}</span>
                    )}
                  </button>
                ))}
              </div>
              <span className="work-note">
                AI VIDEO WORK. CLEARLY LABELLED DESIGN CONCEPTS.
              </span>
            </div>
            <div
              className={`project-grid ${filter !== "All work" ? "is-filtered" : ""}`}
            >
              {projects
                .filter((p) => filter === "All work" || p.category === filter)
                .map((p) => (
                  <article
                    className={`project project-${p.visual}`}
                    key={p.brand}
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
                          {p.brand}{" "}
                          <span>
                            / {p.video ? "AI VIDEO" : "CONCEPT"}{" "}
                            {String(projects.indexOf(p) + 1).padStart(2, "0")}
                          </span>
                        </span>
                        <h3>
                          <button onClick={() => setProject(p)}>
                            {p.title}
                          </button>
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
                We’d love to hear it <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
        <section id="about" className="section about-section">
          <div className="container">
            <SectionLabel number="03">THE MINDS BEHIND THE WORK</SectionLabel>
            <div className="about-layout">
              <div>
                <h2>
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
                  Cresgrow is an independent creative partner based in Nigeria,
                  working with ambitious businesses, startups and individuals
                  wherever they are.
                </p>
                <p>
                  We connect strategy, storytelling and design so your brand
                  feels considered at every touchpoint. Whether you’re launching
                  something new or rethinking what comes next, we start with
                  your goals and build from there.
                </p>
                <div className="values">
                  {[
                    [
                      "Thought before execution",
                      "We understand your audience and the problem before choosing the creative direction.",
                    ],
                    [
                      "One connected creative vision",
                      "Your ads, identity and website work together, even when we build them one piece at a time.",
                    ],
                    [
                      "A clear, collaborative process",
                      "Defined deliverables, honest conversations and room for your perspective at every step.",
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
        <section id="process" className="section process-section">
          <div className="container">
            <SectionLabel number="04">HOW WE MAKE IT HAPPEN</SectionLabel>
            <div className="section-heading">
              <h2>
                Great work.
                <br />
                <em>No guesswork.</em>
              </h2>
              <p>
                A clear path from “what if” to “it’s live.”
                <br />
                You’ll always know where we are and what comes next.
              </p>
            </div>
            <div className="process-grid">
              {[
                [
                  "Discover",
                  "We listen first. Your goals, audience and ambitions become the foundation of a focused creative brief.",
                ],
                [
                  "Define",
                  "We align on the direction, deliverables, budget and timeline. A shared plan before the making begins.",
                ],
                [
                  "Create",
                  "We bring the idea to life, share progress and refine the details with your feedback at agreed checkpoints.",
                ],
                [
                  "Deliver",
                  "We check the work, prepare your final assets and make the handover clear, so you’re ready for what’s next.",
                ],
              ].map(([title, text], i) => (
                <article key={title}>
                  <div className="process-number">
                    <span>0{i + 1}</span>
                    {i === 3 ? <Check size={20} /> : <ArrowRight size={20} />}
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="testimonials" className="trust-section">
          <div className="container trust-content">
            <div>
              <SectionLabel>TRUST, EARNED THROUGH THE WORK</SectionLabel>
              <h2>
                Your story could be
                <br />
                our next <em>great collaboration.</em>
              </h2>
            </div>
            <div>
              <p>
                We’re building a portfolio of thoughtful partnerships. Verified
                client stories will be shared here as they become available.
              </p>
              <p>
                For now, get to know our approach, explore the concepts and tell
                us what great work means to you.
              </p>
              <a href="#contact" className="text-link">
                Let’s start a conversation <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>
        <section id="faq" className="section faq-section">
          <div className="container faq-layout">
            <div>
              <SectionLabel number="05">A LITTLE MORE CLARITY</SectionLabel>
              <h2>
                Good questions.
                <br />
                <em>Honest answers.</em>
              </h2>
              <p>Something else on your mind?</p>
              <a href="mailto:cresgrow.co@gmail.com" className="text-link">
                Ask us directly <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer], i) => (
                <details key={question} name="faq">
                  <summary>
                    <span className="faq-index">0{i + 1}</span>
                    {question}
                    <Plus className="faq-plus" size={18} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="section contact-section">
          <div className="container">
            <SectionLabel number="06">LET’S MAKE YOUR NEXT MOVE</SectionLabel>
            <div className="contact-layout">
              <div className="contact-copy">
                <h2>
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
                  picture. Tell us where you want to go, and let’s work out how
                  to get there.
                </p>
                <a className="contact-email" href="mailto:cresgrow.co@gmail.com">
                  cresgrow.co@gmail.com <ArrowUpRight size={22} />
                </a>
                <div className="contact-location">
                  <span className="tiny-square" />
                  BASED IN NIGERIA. THINKING BEYOND BORDERS.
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
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Brand />
              <p>
                Independent thinking.
                <br />
                Unforgettable creative.
              </p>
            </div>
            <div className="footer-links">
              <h3>EXPLORE</h3>
              {[
                ["Our work", "work"],
                ["About us", "about"],
                ["Our process", "process"],
                ["FAQs", "faq"],
              ].map(([label, id]) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </div>
            <div className="footer-links">
              <h3>WHAT WE DO</h3>
              {services.map((s, i) => (
                <a key={s.name} href="#contact" onClick={() => inquire([i])}>
                  {s.short}
                  {i === 2 && " + SEO"}
                </a>
              ))}
            </div>
            <div className="footer-links">
              <h3>LET’S CONNECT</h3>
              {socialLinks.map(([name, url]) => (
                <a
                  href={url}
                  key={name}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} (opens in a new tab)`}
                >
                  {name} <ArrowUpRight size={13} />
                </a>
              ))}
              <a href="mailto:cresgrow.co@gmail.com">
                cresgrow.co@gmail.com <ArrowUpRight size={13} />
              </a>
              <a href="#contact">
                Start a project <ArrowUpRight size={13} />
              </a>
              <span>Abuja, Nigeria</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Cresgrow. All rights reserved.
            </span>
            <span>GOOD DESIGN. REAL INTENTION.</span>
            <a href="#home">
              Back to top <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </footer>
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
