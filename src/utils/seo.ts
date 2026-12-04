import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const SITE_URL = 'https://eurokidsgwalior.in';
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/slider/slide1.jpg`;

interface PageMeta {
  title: string;
  description: string;
  keywords?: string;
}

const ROUTE_META: Record<string, PageMeta> = {
  '/': {
    title: 'EuroKids Gwalior | Best Preschool & Playschool in Balwant Nagar, Thatipur',
    description:
      'EuroKids Balwant Nagar, Thatipur, Gwalior — Admissions Open 2026-27 for Playgroup, Nursery, EuroJunior, EuroSenior & Day Care. CCTV safety, police verified staff, Heureka curriculum & green play garden.',
    keywords:
      'EuroKids Gwalior, EuroKids Balwant Nagar, Preschool in Gwalior, Playschool Thatipur Gwalior, Best Nursery School Gwalior, Playgroup Balwant Nagar, EuroJunior EuroSenior Gwalior'
  },
  '/programs': {
    title: 'Preschool Programs (1.8–6 Yrs) | Playgroup, Nursery, EuroJunior & EuroSenior - EuroKids Gwalior',
    description:
      'Explore age-structured early learning programs at EuroKids Balwant Nagar, Gwalior: Playgroup (1.8–3 yrs), Nursery (3–4 yrs), EuroJunior (4–5 yrs), and EuroSenior (5–6 yrs) with Heureka pedagogy.'
  },
  '/about': {
    title: 'About Us & Heureka Curriculum | EuroKids Balwant Nagar, Gwalior',
    description:
      'Discover the 8th Edition Heureka Visible Thinking curriculum, daily routine, and Director Mrs. Sadhna Shrivastava (30+ yrs experience) at EuroKids Balwant Nagar, Thatipur, Gwalior.'
  },
  '/admissions': {
    title: 'Admissions 2026-27 & Fee Enquiry | EuroKids Balwant Nagar, Gwalior',
    description:
      'Apply for 2026-27 preschool admissions at EuroKids Balwant Nagar, Gwalior. View 4 easy admission steps, FAQs, and download the prospectus & admission form PDF.'
  },
  '/campus': {
    title: 'Child-Safe Campus, CCTV & Play Area | EuroKids Balwant Nagar, Gwalior',
    description:
      'Tour our TÜV-certified, 100% CCTV-monitored preschool campus in Thatipur, Gwalior with police-verified staff, AC classrooms, 24x7 power backup & soft-turf outdoor play garden.'
  },
  '/gallery': {
    title: 'Campus & Classroom Photo Gallery | EuroKids Balwant Nagar, Gwalior',
    description:
      'See real classroom moments, Montessori activities, festive celebrations, and indoor/outdoor play zones at EuroKids Balwant Nagar, Gwalior.'
  },
  '/feedbacks': {
    title: 'Parent Reviews & Testimonials | EuroKids Balwant Nagar, Gwalior',
    description:
      'Read verified parent feedback and reviews from families across Balwant Nagar, Thatipur, City Centre & Morar in Gwalior.'
  },
  '/contact': {
    title: 'Contact & Visit Campus | EuroKids Balwant Nagar, Thatipur, Gwalior',
    description:
      'Visit EuroKids at E46-A, Balwant Nagar, Gandhi Rd, Thatipur, Gwalior 474011 or call +91-9183686765 to book a campus tour.'
  }
};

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
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_META[normalizedPath] ?? ROUTE_META['/'];
    const canonicalUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

    document.title = meta.title;
    setCanonical(canonicalUrl);
    setMetaTag('meta[name="title"]', 'name', 'title', meta.title);
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    if (meta.keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', meta.keywords);
    }

    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);

    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);
  }, [pathname]);

  return null;
};
