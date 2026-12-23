import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { trackEvent } from '../../utils/analytics';

const navItems = [
  { label: 'Services', href: '/services', hash: '#services' },
  { label: 'Our Work', href: '/work', hash: '#work' },
  { label: 'About Us', href: '/about', hash: '#about' },
  { label: 'Our Process', href: '/process', hash: '#process' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (!menuOpen) return;
    function close(event) {
      if (event.type === 'keydown' && event.key === 'Escape') {
        setMenuOpen(false);
        menuRef.current?.focus();
      }
      if (event.type === 'pointerdown' && !navRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, [menuOpen]);

  const handleStartProject = () => {
    setMenuOpen(false);
    trackEvent('cta_click', { cta: 'header_start_project' });
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" ref={navRef}>
        <div className="nav-inner">
          {isHome ? (
            <a className="brand" href="#home" aria-label="Cresgrow home">
              <span className="brand-symbol" aria-hidden="true">
                ✳
              </span>
              cresgrow<span className="brand-period">.</span>
            </a>
          ) : (
            <Link className="brand" to="/" aria-label="Cresgrow home">
              <span className="brand-symbol" aria-hidden="true">
                ✳
              </span>
              cresgrow<span className="brand-period">.</span>
            </Link>
          )}
          <nav
            id="main-navigation"
            className={menuOpen ? 'nav-links is-open' : 'nav-links'}
            aria-label="Main navigation"
          >
            {navItems.map((item) =>
              isHome ? (
                <a
                  key={item.href}
                  href={item.hash}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              )
            )}
            {isHome ? (
              <a
                className="mobile-project"
                href="#contact"
                onClick={handleStartProject}
              >
                Start a project <ArrowUpRight size={16} />
              </a>
            ) : (
              <Link
                className="mobile-project"
                to="/contact"
                onClick={handleStartProject}
              >
                Start a project <ArrowUpRight size={16} />
              </Link>
            )}
          </nav>
          {isHome ? (
            <a
              className="nav-cta"
              href="#contact"
              onClick={handleStartProject}
            >
              Start a project <ArrowUpRight size={17} />
            </a>
          ) : (
            <Link className="nav-cta" to="/contact" onClick={handleStartProject}>
              Start a project <ArrowUpRight size={17} />
            </Link>
          )}
          <button
            ref={menuRef}
            className="menu-toggle icon-button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
