import { Link, useLocation } from 'react-router-dom';
import { getBreadcrumbs } from '../../data/seo';

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const breadcrumbs = getBreadcrumbs(pathname);

  if (breadcrumbs.length <= 1) return null;

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <div className="container">
        <ol>
          {breadcrumbs.map((crumb, index) => {
            const isCurrent = index === breadcrumbs.length - 1;
            return (
              <li key={`${crumb.path}-${crumb.name}`}>
                {isCurrent ? (
                  <span aria-current="page">{crumb.name}</span>
                ) : (
                  <>
                    <Link to={crumb.path}>{crumb.name}</Link>
                    <span aria-hidden="true"> / </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
