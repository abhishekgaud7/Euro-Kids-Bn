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
    title: 'EuroKids Preschool Gwalior | PlayGroup, Nursery & Kindergarten',
    description:
      'Best preschool in Gwalior at Balwant Nagar (Thatipur) & Harishankar Puram. Safe 24/7 CCTV campus, Heureka curriculum & admissions open for PlayGroup to UKG.',
    keywords:
      'EuroKids Preschool Gwalior, Best Preschool in Gwalior, Playschool Balwant Nagar Thatipur, Preschool Harishankar Puram Lashkar, PlayGroup Gwalior, Nursery School Gwalior, EuroJunior LKG, EuroSenior UKG, Heureka Curriculum'
  },
  '/programs': {
    title: 'Preschool Programs (2–6 Yrs) | PlayGroup, Nursery, LKG & UKG - EuroKids Gwalior',
    description:
      'Explore age-structured early learning programs at EuroKids Preschool Gwalior: PlayGroup (2–3 yrs), Nursery (3–4 yrs), EuroJunior/LKG (4–5 yrs), and EuroSenior/UKG (5–6 yrs) with Heureka curriculum.'
  },
  '/about': {
    title: 'About Us & Heureka Curriculum | EuroKids Preschool Gwalior',
    description:
      'Discover the 8th Edition Heureka Visible Thinking curriculum, daily routine, and Director Mrs. Sadhna Shrivastava (30+ yrs experience) at EuroKids Preschool Gwalior.'
  },
  '/admissions': {
    title: 'Admissions 2026-27 & Fee Enquiry | EuroKids Preschool Gwalior',
    description:
      'Apply for 2026-27 preschool admissions at EuroKids Preschool Gwalior (Balwant Nagar & Harishankar Puram). View 4 easy steps, FAQs, and download forms.'
  },
  '/campus': {
    title: 'Child-Safe Campus, CCTV & Play Area | EuroKids Preschool Gwalior',
    description:
      'Tour our TÜV-certified, 24/7 CCTV-monitored preschool campus in Gwalior with police-verified staff, AC classrooms, power backup & soft-turf play garden.'
  },
  '/gallery': {
    title: 'Campus & Classroom Photo Gallery | EuroKids Preschool Gwalior',
    description:
      'See real classroom moments, Montessori activities, festive celebrations, and indoor/outdoor play zones at EuroKids Preschool Gwalior.'
  },
  '/feedbacks': {
    title: 'Parent Reviews & Testimonials | EuroKids Preschool Gwalior',
    description:
      'Read verified parent feedback and reviews from families across Balwant Nagar, Thatipur, Harishankar Puram, Lashkar & City Centre in Gwalior.'
  },
  '/contact': {
    title: 'Contact & Visit Campus | EuroKids Preschool Gwalior',
    description:
      'Visit EuroKids Preschool Gwalior at Balwant Nagar, Thatipur (+91-8056286765) or Harishankar Puram, Lashkar (+91-9617314961) to book a campus tour.'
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

    setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);
  }, [pathname]);

  return null;
};
