import { ComponentType } from 'react';

const RETRY_KEY = 'ek_route_retry_at';

const withChunkRetry = <T extends ComponentType<Record<string, never>>>(
  loader: () => Promise<{ default: T }>
): (() => Promise<{ default: T }>) => {
  return async () => {
    try {
      return await loader();
    } catch (error) {
      try {
        const lastRetry = Number(sessionStorage.getItem(RETRY_KEY) || '0');
        if (Date.now() - lastRetry > 15_000) {
          sessionStorage.setItem(RETRY_KEY, String(Date.now()));
          window.location.reload();
        }
      } catch {
        // Ignore storage access errors.
      }
      throw error;
    }
  };
};

export const routeLoaders = {
  about: withChunkRetry(() => import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }))),
  programs: withChunkRetry(() => import('../pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage }))),
  admissions: withChunkRetry(() => import('../pages/AdmissionsPage').then((m) => ({ default: m.AdmissionsPage }))),
  campus: withChunkRetry(() => import('../pages/CampusPage').then((m) => ({ default: m.CampusPage }))),
  gallery: withChunkRetry(() => import('../pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))),
  feedbacks: withChunkRetry(() => import('../pages/FeedbacksPage').then((m) => ({ default: m.FeedbacksPage }))),
  contact: withChunkRetry(() => import('../pages/ContactPage').then((m) => ({ default: m.ContactPage })))
};

export type RouteKey = keyof typeof routeLoaders;
export type InitialPageComponents = Partial<Record<RouteKey, ComponentType<Record<string, never>>>>;

export const getRouteKeyFromPath = (pathname: string): RouteKey | null => {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  if (clean in routeLoaders) {
    return clean as RouteKey;
  }
  return null;
};

const prefetched = new Set<RouteKey>();

export const prefetchRoute = (key: RouteKey) => {
  if (prefetched.has(key)) return;
  prefetched.add(key);
  routeLoaders[key]().catch(() => {
    prefetched.delete(key);
  });
};

export const prefetchAllRoutes = () => {
  (Object.keys(routeLoaders) as RouteKey[]).forEach((key) => {
    prefetchRoute(key);
  });
};
