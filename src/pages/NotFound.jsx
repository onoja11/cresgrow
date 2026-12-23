import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MetaTags } from '../components/SEO/MetaTags';
import { SectionLabel } from '../components/UI/SectionLabel';
import { getRouteSeo } from '../data/seo';

export function NotFound() {
  const { metadata, structuredData } = getRouteSeo('/404');

  return (
    <>
      <MetaTags {...metadata} structuredData={structuredData} />
      <section className="section not-found-section" aria-labelledby="not-found-heading">
        <div className="container">
          <SectionLabel>404 / PAGE NOT FOUND</SectionLabel>
          <h1 id="not-found-heading">
            This page took a <em>different direction.</em>
          </h1>
          <p>
            The page you were looking for could not be found. Explore our
            creative services, take a look at our work, or get in touch about
            your next project.
          </p>
          <div className="not-found-actions">
            <Link className="button button-lime" to="/">
              Back to home <ArrowUpRight size={18} />
            </Link>
            <Link className="text-link" to="/services">
              Explore our services <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" to="/contact">
              Contact us <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}