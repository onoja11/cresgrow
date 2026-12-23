import { renderToString } from 'react-dom/server';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routeObjects } from './routes.jsx';

export function render(url) {
  const router = createMemoryRouter(routeObjects, {
    initialEntries: [url],
  });
  const html = renderToString(<RouterProvider router={router} />);
  return { html };
}
