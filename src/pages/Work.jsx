import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { Artwork } from '../components/UI/Artwork';
import { ProjectDialog } from '../components/UI/ProjectDialog';
import { projects } from '../data/projects';
import { getServiceById } from '../data/services';
import { getRouteSeo } from '../data/seo';

export function Work() {
  const { metadata, structuredData } = getRouteSeo('/work');
  const [filter, setFilter] = useState('All work');
  const [project, setProject] = useState(null);

  const filteredProjects =
    filter === 'All work'
      ? projects
      : projects.filter((p) => p.category === filter);

  const inquireFromProject = (serviceIds) => {
    const names = serviceIds
      .map((id) => getServiceById(id)?.name)
      .filter(Boolean);
    window.location.href = `/contact?services=${encodeURIComponent(names.join(','))}`;
  };

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section
        id="work"
        className="section work-section"
        aria-labelledby="work-heading"
      >
        <div className="container">
          <SectionLabel>OUR WORK &amp; CREATIVE EXPLORATIONS</SectionLabel>
          <div className="section-heading">
            <div>
              <h1 id="work-heading">
                A glimpse of
                <br />
                what&apos;s <em>possible.</em>
              </h1>
              <p>
                Different worlds. The same attention to detail.
                <br />
                Watch our AI video work and explore independent concepts in
                brand and digital.
              </p>
            </div>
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
            {filteredProjects.map((p) => (
              <article className={`project project-${p.visual}`} key={p.id}>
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
                    <h2>
                      <button onClick={() => setProject(p)}>{p.title}</button>
                    </h2>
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
            <a href="/contact" className="text-link">
              We&apos;d love to hear it <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
      {project && (
        <ProjectDialog
          project={project}
          onClose={() => setProject(null)}
          inquire={inquireFromProject}
        />
      )}
    </>
  );
}