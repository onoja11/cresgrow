import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routeObjects } from './routes';
import './App.css';

const router = createBrowserRouter(routeObjects);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
