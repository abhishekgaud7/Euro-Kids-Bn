import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { getRouteKeyFromPath, InitialPageComponents, routeLoaders } from './utils/routePrefetch';
import { normalizeRoutePath } from './utils/seo';
import './index.css';

async function mountApp() {
  const rootEl = document.getElementById('root')!;
  const prerenderedRoute = rootEl.getAttribute('data-prerendered-route');
  const currentPath = normalizeRoutePath(window.location.pathname);
  const canHydrate = rootEl.hasChildNodes() && prerenderedRoute === currentPath;

  let initialComponents: InitialPageComponents | undefined;
  if (canHydrate) {
    const routeKey = getRouteKeyFromPath(currentPath);
    if (routeKey) {
      const mod = await routeLoaders[routeKey]();
      initialComponents = { [routeKey]: mod.default };
    }

    ReactDOM.hydrateRoot(
      rootEl,
      <React.StrictMode>
        <BrowserRouter>
          <App initialComponents={initialComponents} />
        </BrowserRouter>
      </React.StrictMode>
    );
    return;
  }

  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
}

void mountApp();
