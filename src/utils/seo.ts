import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const SITE_URL = 'https://eurokidsgwalior.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/slider/slide1.jpg`;

export interface PageMeta {
  title: string;
  description: string;
  keywords: string;
  robots: string;
}

export const ROUTE_META: Record<string, PageMeta> = {
  '/': {
    title: 'EuroKids Preschool Gwalior | Best Preschool & Play School in Gwalior',
    description:
      'EuroKids Preschool Gwalior (Balwant Nagar, Thatipur) — Best preschool, play school, nursery & kindergarten in Gwalior. 24/7 CCTV campus, Heureka curriculum & admissions open.',
    keywords:
      'EuroKids Gwalior, EuroKids Preschool Gwalior, Best Preschool in Gwalior, Play School in Gwalior, Nursery School in Gwalior, Kindergarten in Gwalior, Preschool Admissions Gwalior, Balwant Nagar, Thatipur, Heureka Curriculum',
    robots: 'index, follow'
  },
  '/about': {
    title: 'About EuroKids Gwalior & Heureka Curriculum | Best Preschool in Gwalior',
    description:
      'Learn about EuroKids Preschool Gwalior (Balwant Nagar, Thatipur), our 8th Edition Heureka Visible Thinking curriculum, daily routine, and Director Mrs. Sadhna Shrivastava (30+ yrs experience).',
    keywords:
      'About EuroKids Gwalior, Heureka Curriculum Gwalior, Best Preschool in Gwalior, EuroKids Balwant Nagar Thatipur, Early Childhood Education Gwalior',
    robots: 'index, follow'
  },
  '/programs': {
    title: 'Playgroup, Nursery & Kindergarten in Gwalior | EuroKids Preschool Gwalior',
    description:
      'Explore early learning programs at EuroKids Preschool Gwalior: Playgroup (1.8–3 yrs), Nursery School (3–4 yrs), EuroJunior/LKG (4–5 yrs), and EuroSenior/UKG (5–6 yrs) in Balwant Nagar, Thatipur.',
    keywords:
      'Play School in Gwalior, Nursery School in Gwalior, Kindergarten in Gwalior, Playgroup Balwant Nagar Gwalior, EuroJunior LKG Gwalior, EuroSenior UKG Gwalior',
    robots: 'index, follow'
  },
  '/admissions': {
    title: 'Preschool Admissions Gwalior 2026-27 & Fee Enquiry | EuroKids Gwalior',
    description:
      'Apply for Preschool Admissions in Gwalior (2026-27) at EuroKids Balwant Nagar, Thatipur. View the 4-step admission process, FAQs, and download prospectus & admission forms.',
    keywords:
      'Preschool Admissions Gwalior, Nursery Admission Gwalior 2026-27, Play School Admission Thatipur Gwalior, EuroKids Gwalior Fee Enquiry',
    robots: 'index, follow'
  },
  '/campus': {
    title: 'Child-Safe Preschool Campus & CCTV Safety | EuroKids Preschool Gwalior',
    description:
      'Tour the child-safe campus of EuroKids Balwant Nagar, Gwalior: 24/7 CCTV monitoring, police-verified staff, AC classrooms, power backup, clean kitchen & outdoor play area.',
    keywords:
      'Safe Preschool in Gwalior, CCTV Play School Thatipur Gwalior, EuroKids Balwant Nagar Campus, Best Preschool Infrastructure Gwalior',
    robots: 'index, follow'
  },
  '/gallery': {
    title: 'Classroom & Activity Photo Gallery | EuroKids Preschool Gwalior',
    description:
      'Browse real classroom photos, Montessori learning kits, festival celebrations, and indoor/outdoor play moments at EuroKids Preschool Balwant Nagar, Gwalior.',
    keywords:
      'EuroKids Gwalior Photos, Play School Classroom Gallery Gwalior, Montessori Activities Balwant Nagar, Kindergarten Events Gwalior',
    robots: 'index, follow'
  },
  '/feedbacks': {
    title: 'Parent Reviews & Testimonials | Best Preschool in Gwalior - EuroKids',
    description:
      'Read verified parent reviews and feedback slips from families in Balwant Nagar, Thatipur, and City Centre, Gwalior who trust EuroKids Preschool.',
    keywords:
      'EuroKids Gwalior Reviews, Best Preschool in Gwalior Reviews, Parent Testimonials EuroKids Balwant Nagar, Play School Feedback Thatipur',
    robots: 'index, follow'
  },
  '/contact': {
    title: 'Contact EuroKids Preschool Gwalior | Balwant Nagar, Thatipur Campus',
    description:
      'Visit EuroKids Preschool Gwalior at E46-A, Balwant Nagar, Gandhi Rd, Thatipur, Gwalior 474011 or call +91-9183686765 to book a campus tour.',
    keywords:
      'Contact EuroKids Gwalior, EuroKids Balwant Nagar Address, Play School in Thatipur Gwalior Phone, Kindergarten Near City Centre Gwalior',
    robots: 'index, follow'
  }
};

const ADMIN_META: PageMeta = {
  title: 'Admin Portal | EuroKids Preschool Gwalior',
  description: 'Restricted administration portal for EuroKids Balwant Nagar, Gwalior.',
  keywords: 'EuroKids Admin',
  robots: 'noindex, nofollow'
};

export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function isAdminRoute(pathname: string): boolean {
  const normalized = normalizeRoutePath(pathname);
  return (
    normalized === '/admin' ||
    normalized.startsWith('/admin/') ||
    normalized === '/eurokids-owner-gate' ||
    normalized.startsWith('/eurokids-owner-gate/')
  );
}

export function getRouteMeta(pathname: string): { meta: PageMeta; canonicalUrl: string; isAdmin: boolean } {
  const normalizedPath = normalizeRoutePath(pathname);
  const admin = isAdminRoute(normalizedPath);
  if (admin) {
    return {
      meta: ADMIN_META,
      canonicalUrl: `${SITE_URL}${normalizedPath}`,
      isAdmin: true
    };
  }
  const meta = ROUTE_META[normalizedPath] ?? ROUTE_META['/'];
  const canonicalPath = ROUTE_META[normalizedPath] ? normalizedPath : '/';
  const canonicalUrl = canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`;
  return { meta, canonicalUrl, isAdmin: false };
}

function setMetaTag(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export const RouteSEO: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { meta, canonicalUrl } = getRouteMeta(pathname);

    document.title = meta.title;
    setCanonical(canonicalUrl);
    setMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots);
    setMetaTag('meta[name="title"]', 'name', 'title', meta.title);
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', meta.keywords);

    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);

    setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);
  }, [pathname]);

  return null;
};
