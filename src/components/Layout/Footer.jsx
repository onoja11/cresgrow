import { NavLink } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../../data/services';
import { trackEvent } from '../../utils/analytics';

const socialLinks = [
  ['Instagram', import.meta.env.VITE_INSTAGRAM_URL],
  ['LinkedIn', import.meta.env.VITE_LINKEDIN_URL],
  ['X', import.meta.env.VITE_X_URL],
].filter(([, url]) => {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
});

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <NavLink className="brand" to="/" aria-label="Cresgrow home">
              <span className="brand-symbol" aria-hidden="true">
                ✳
              </span>
              cresgrow<span className="brand-period">.</span>
            </NavLink>
            <p>
              Independent thinking.
              <br />
              Unforgettable creative.
            </p>
          </div>
          <div className="footer-links">
            <h3>EXPLORE</h3>
            {[
              ['Our Work', '/work'],
              ['About Us', '/about'],
              ['Our Process', '/process'],
              ['FAQs', '/faq'],
            ].map(([label, href]) => (
              <NavLink key={href} to={href}>
                {label}
              </NavLink>
            ))}
          </div>
          <div className="footer-links">
            <h3>WHAT WE DO</h3>
            {services.map((s, i) => (
              <NavLink key={s.id} to={`/services/${s.id}`}>
                {s.short}
                {i === 2 && ' + SEO'}
              </NavLink>
            ))}
          </div>
          <div className="footer-links">
            <h3>LET&apos;S CONNECT</h3>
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
            <a
              href="mailto:cresgrow.co@gmail.com"
              onClick={() => trackEvent('contact_click', { method: 'email' })}
            >
              cresgrow.co@gmail.com <ArrowUpRight size={13} />
            </a>
            <NavLink to="/contact">
              Start a project <ArrowUpRight size={13} />
            </NavLink>
            <span>Abuja, Nigeria</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} Cresgrow. All rights reserved.
          </span>
          <span>GOOD DESIGN. REAL INTENTION.</span>
          <NavLink to="/">
            Back to top <ArrowUpRight size={15} />
          </NavLink>
        </div>
      </div>
    </footer>
  );
}