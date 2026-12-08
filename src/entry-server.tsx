import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { CampusPage } from './pages/CampusPage';
import { GalleryPage } from './pages/GalleryPage';
import { FeedbacksPage } from './pages/FeedbacksPage';
import { ContactPage } from './pages/ContactPage';
import { getRouteMeta } from './utils/seo';
import { InitialPageComponents } from './utils/routePrefetch';

const ALL_PUBLIC_COMPONENTS: InitialPageComponents = {
  about: AboutPage,
  programs: ProgramsPage,
  admissions: AdmissionsPage,
  campus: CampusPage,
  gallery: GalleryPage,
  feedbacks: FeedbacksPage,
  contact: ContactPage
};

export function renderRoute(url: string) {
  const { meta, canonicalUrl } = getRouteMeta(url);
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App initialComponents={ALL_PUBLIC_COMPONENTS} />
      </StaticRouter>
    </React.StrictMode>
  );

  return {
    html,
    meta,
    canonicalUrl
  };
}
