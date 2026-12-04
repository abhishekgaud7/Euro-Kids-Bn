export const routeLoaders = {
  about: () => import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })),
  programs: () => import('../pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage })),
  admissions: () => import('../pages/AdmissionsPage').then((m) => ({ default: m.AdmissionsPage })),
  campus: () => import('../pages/CampusPage').then((m) => ({ default: m.CampusPage })),
  gallery: () => import('../pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
  feedbacks: () => import('../pages/FeedbacksPage').then((m) => ({ default: m.FeedbacksPage })),
  contact: () => import('../pages/ContactPage').then((m) => ({ default: m.ContactPage }))
};

export type RouteKey = keyof typeof routeLoaders;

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
