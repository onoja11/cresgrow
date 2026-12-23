import { MainLayout } from './components/Layout/MainLayout';
import { Home } from './pages/Home';
import { ServicesOverview } from './pages/ServicesOverview';
import { About } from './pages/About';
import { Work } from './pages/Work';
import { Process } from './pages/Process';
import { FAQ } from './pages/FAQ';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { ArticlePage } from './pages/ArticlePage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import CinematicAIAds from './pages/services/CinematicAIAds';
import UGCAds from './pages/services/UGCAds';
import Branding from './pages/services/Branding';
import WebDesign from './pages/services/WebDesign';
import GraphicDesign from './pages/services/GraphicDesign';
import { articles } from './data/articles';
import { caseStudies } from './data/caseStudies';

export const routeObjects = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <ServicesOverview /> },
      { path: 'services/cinematic-ai-ads', element: <CinematicAIAds /> },
      { path: 'services/ugc-ads', element: <UGCAds /> },
      { path: 'services/branding', element: <Branding /> },
      { path: 'services/web-design', element: <WebDesign /> },
      { path: 'services/graphic-design', element: <GraphicDesign /> },
      { path: 'about', element: <About /> },
      { path: 'work', element: <Work /> },
      { path: 'process', element: <Process /> },
      { path: 'faq', element: <FAQ /> },
      { path: 'contact', element: <Contact /> },
      ...articles.map((article) => ({
        path: `insights/${article.slug}`,
        element: <ArticlePage slug={article.slug} />,
      })),
      ...caseStudies.map((study) => ({
        path: `case-studies/${study.slug}`,
        element: <CaseStudyPage slug={study.slug} />,
      })),
      { path: '*', element: <NotFound /> },
    ],
  },
];
