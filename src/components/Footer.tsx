import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, ExternalLink, Sparkles } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { prefetchRoute } from '../utils/routePrefetch';

export const Footer: React.FC = () => {
  const { schoolInfo, openBookVisit, openEnquiryDrawer } = useData();

  return (
    <footer className="bg-slate-900 text-slate-300 relative overflow-hidden border-t-2 border-amber-400">
      {/* Decorative Top Wave Pattern */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-rose-400 to-sky-400" />

      <div className="max-w-7xl mx-auto px-4 pt-8 pb-20 md:pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6">
          {/* Column 1: School Identity */}
          <div className="space-y-3">
            <Link
              to="/"
              aria-label="EuroKids Preschool Gwalior Home"
              className="inline-block p-2 rounded-xl bg-white shadow-md hover:opacity-95 transition-opacity"
              title="EuroKids Preschool Gwalior"
            >
              <img
                src="/images/eurokids-logo.jpg"
                alt="EuroKids Preschool Gwalior official logo"
                width={740}
                height={558}
                loading="lazy"
                decoding="async"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed">
              {schoolInfo.tagline} Providing a safe, nurturing environment where children discover, play, and prepare for primary school with joy.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <nav aria-label="Footer navigation" className="space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" aria-label="About EuroKids Preschool Gwalior" onMouseEnter={() => prefetchRoute('about')} className="hover:text-amber-400 transition-colors duration-100">About Us</Link>
              </li>
              <li>
                <Link to="/admissions" aria-label="Admission Process and Fees" onMouseEnter={() => prefetchRoute('admissions')} className="hover:text-amber-400 transition-colors duration-100">Admission Process & Fees</Link>
              </li>
              <li>
                <Link to="/gallery" aria-label="Campus Photo Gallery" onMouseEnter={() => prefetchRoute('gallery')} className="hover:text-amber-400 transition-colors duration-100">Photo Gallery</Link>
              </li>
              <li>
                <Link to="/feedbacks" aria-label="Parent Testimonials and Reviews" onMouseEnter={() => prefetchRoute('feedbacks')} className="hover:text-amber-400 transition-colors duration-100">Parent Testimonials</Link>
              </li>
              <li>
                <Link to="/contact" aria-label="Contact and Campus Directions" onMouseEnter={() => prefetchRoute('contact')} className="hover:text-amber-400 transition-colors duration-100">Contact & Directions</Link>
              </li>
            </ul>
          </nav>

          {/* Column 3: Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Get in Touch
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{schoolInfo.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${schoolInfo.phone}`} aria-label={`Call ${schoolInfo.phone}`} className="hover:text-amber-400 transition-colors duration-100">
                  {schoolInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${schoolInfo.email}`} aria-label={`Email ${schoolInfo.email}`} className="hover:text-amber-400 transition-colors duration-100">
                  {schoolInfo.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Interactive Campus Map */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Campus Location</span>
              </h4>
              <a
                href={schoolInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open EuroKids Gwalior campus location in Google Maps"
                className="text-[11px] font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors duration-100"
              >
                <span>Full Map</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-md bg-slate-800 h-36 w-full relative">
              <iframe
                title="EuroKids Preschool in Balwant Nagar, Gwalior"
                src="https://maps.google.com/maps?q=EuroKids+Preschool+in+Balwant+Nagar%2C+Gandhi+Rd%2C+Thatipur%2C+Gwalior%2C+Madhya+Pradesh+474011&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Key Points Trust Strip */}
        <div className="py-2.5 px-3 sm:px-4 rounded-xl bg-slate-800/80 border border-slate-700/60 grid grid-cols-1 min-[420px]:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:justify-between gap-2.5 sm:gap-3 text-xs font-semibold text-slate-300 mb-6">
          <div className="inline-flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>CCTV & Police Verified Staff</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-amber-400">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>TÜV Certified Centre</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-sky-400">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>24x7 Power Backup & AC</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-emerald-300">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Open Green Play Garden</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} EuroKids Balwant Nagar, Gwalior. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Open admission enquiry form" onClick={openEnquiryDrawer} className="hover:text-amber-400 transition-colors duration-100 cursor-pointer">
              Admission Enquiry
            </button>
            <span>•</span>
            <button type="button" aria-label="Book campus walkthrough" onClick={openBookVisit} className="hover:text-amber-400 transition-colors duration-100 cursor-pointer">
              Book Walkthrough
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
