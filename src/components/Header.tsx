import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Sparkles,
  Menu as MenuIcon,
  X,
  ShieldCheck,
  Calendar,
  Compass,
  GraduationCap,
  Baby,
  Smile,
  Award,
  BookOpen,
  Users,
  Sun,
  Image as ImageIcon
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { prefetchRoute } from '../utils/routePrefetch';

interface HeaderProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const { schoolInfo, openBookVisit, openEnquiryDrawer } = useData();
  const location = useLocation();

  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const programDropdownItems = [
    {
      id: 'playgroup',
      name: 'Playgroup',
      age: '1.8 – 3 Years',
      desc: 'First steps with sensory exploration & play.',
      icon: Baby,
      color: 'bg-amber-100 text-amber-700'
    },
    {
      id: 'nursery',
      name: 'Nursery',
      age: '3 – 4 Years',
      desc: 'Nurturing curiosity, speech & early counting.',
      icon: Smile,
      color: 'bg-sky-100 text-sky-700'
    },
    {
      id: 'junior-kg',
      name: 'EuroJunior',
      age: '4 – 5 Years',
      desc: 'Connecting ideas, early phonics & social play.',
      icon: GraduationCap,
      color: 'bg-emerald-100 text-emerald-700'
    },
    {
      id: 'senior-kg',
      name: 'EuroSenior',
      age: '5 – 6 Years',
      desc: 'Reading, foundational math & Grade 1 readiness.',
      icon: Award,
      color: 'bg-pink-100 text-pink-700'
    }
  ];

  const aboutDropdownItems = [
    {
      title: 'Heureka Curriculum',
      desc: 'Visible thinking & hands-on sensory learning.',
      icon: BookOpen,
      color: 'bg-amber-100 text-amber-700'
    },
    {
      title: 'Interactive Day Routine',
      desc: '7-step rhythm balancing play, meals & stories.',
      icon: Sun,
      color: 'bg-rose-100 text-rose-700'
    },
    {
      title: 'Director Spotlight',
      desc: 'Mrs. Sadhna Shrivastava (30+ Yrs Pedagogy Care).',
      icon: Users,
      color: 'bg-emerald-100 text-emerald-700'
    }
  ];

  const campusDropdownItems = [
    {
      title: 'Sunny Classrooms & Play Area',
      desc: 'Low open shelves, soft padded flooring & green patch.',
      icon: Sparkles,
      color: 'bg-emerald-100 text-emerald-700'
    },
    {
      title: 'Child-Safe Campus Infrastructure',
      desc: 'Child-friendly rounded furniture, clean kitchen & soft turf.',
      icon: Compass,
      color: 'bg-sky-100 text-sky-700'
    },
    {
      title: 'CCTV & Police Verified Staff',
      desc: '100% fenced campus with safe pick-up gates.',
      icon: ShieldCheck,
      color: 'bg-rose-100 text-rose-700'
    }
  ];

  const handleNavClick = (linkId: string) => {
    if (setActiveTab) {
      setActiveTab(linkId);
    }
    setIsMobileMenuOpen(false);
    setHoveredMenu(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm bg-white">
      <div className="bg-slate-900 text-slate-200 text-[11px] sm:text-xs py-1.5 sm:py-2 px-3 sm:px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <a
              href={`tel:${schoolInfo.phone}`}
              aria-label={`Call EuroKids Preschool Gwalior at ${schoolInfo.phone}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors duration-100 whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{schoolInfo.phone}</span>
            </a>
            <span className="hidden md:inline text-slate-700">|</span>
            <a
              href={`mailto:${schoolInfo.email}`}
              aria-label={`Email EuroKids Preschool Gwalior at ${schoolInfo.email}`}
              className="hidden md:flex items-center gap-1.5 hover:text-amber-400 transition-colors duration-100 truncate"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{schoolInfo.email}</span>
            </a>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="hidden sm:flex items-center gap-1.5 text-slate-300 truncate">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{schoolInfo.officeHours}</span>
            </span>
          </div>

          <a
            href={schoolInfo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View EuroKids Preschool Balwant Nagar Thatipur Gwalior on Google Maps"
            className="flex items-center gap-1 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-medium border border-amber-500/30 transition-colors duration-100 whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
            <span>Thatipur, Gwalior</span>
          </a>
        </div>
      </div>

      <div className="glass-panel border-b border-blue-100/80 shadow-sm px-3 sm:px-4 py-1.5 sm:py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <Link
            to="/"
            onClick={() => handleNavClick('home')}
            className="flex items-center select-none group shrink-0"
            title="EuroKids Preschool Gwalior"
            aria-label="EuroKids Preschool Gwalior Home"
          >
            <img
              src="/images/eurokids-logo.png"
              alt="EuroKids Preschool Gwalior official logo"
              width={740}
              height={558}
              loading="eager"
              decoding="async"
              className="h-9 min-[380px]:h-10 sm:h-12 xl:h-14 w-auto object-contain transition-transform duration-150 group-hover:scale-105"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            <div
              className="relative"
              onMouseEnter={() => {
                setHoveredMenu('programs');
                prefetchRoute('programs');
              }}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <Link
                to="/programs"
                onFocus={() => prefetchRoute('programs')}
                onClick={() => handleNavClick('programs')}
                aria-label="Preschool Programs PlayGroup to EuroSenior"
                className={`flex items-center gap-1 px-2.5 xl:px-4 py-2 xl:py-2.5 rounded-2xl text-xs xl:text-sm font-extrabold whitespace-nowrap transition-colors duration-100 ${
                  activeTab === 'programs' || location.pathname === '/programs'
                    ? 'bg-blue-100 text-blue-950 shadow-xs'
                    : 'text-slate-700 hover:text-blue-700 hover:bg-blue-50/80'
                }`}
              >
                <span>Programs</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-100 ${
                    hoveredMenu === 'programs' ? 'rotate-180 text-amber-600' : 'text-slate-400'
                  }`}
                />
              </Link>

              <div
                className={`absolute top-full left-0 pt-1 w-80 z-50 transition-[opacity,transform] duration-100 ease-out origin-top ${
                  hoveredMenu === 'programs'
                    ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                    : 'opacity-0 translate-y-1 pointer-events-none invisible'
                }`}
              >
                <div className="glass-dropdown rounded-2xl p-3 shadow-2xl border border-amber-100">
                  <div className="px-3 py-1.5 mb-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Our Learning Programs
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  </div>

                  <div className="space-y-1.5">
                    {programDropdownItems.map((prog) => {
                      const IconComponent = prog.icon;
                      return (
                        <Link
                          key={prog.id}
                          to="/programs"
                          onClick={() => handleNavClick('programs')}
                          aria-label={`View ${prog.name} (${prog.age}) program`}
                          className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/90 transition-colors duration-100"
                        >
                          <div className={`p-2 rounded-xl ${prog.color} transition-transform duration-100 group-hover:scale-105`}>
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors duration-100">
                                {prog.name}
                              </h4>
                              <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                                {prog.age}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {prog.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="relative"
              onMouseEnter={() => {
                setHoveredMenu('about');
                prefetchRoute('about');
              }}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <Link
                to="/about"
                onFocus={() => prefetchRoute('about')}
                onClick={() => handleNavClick('about')}
                aria-label="About EuroKids Preschool Gwalior and Heureka Curriculum"
                className={`flex items-center gap-1 px-2.5 xl:px-4 py-2 xl:py-2.5 rounded-2xl text-xs xl:text-sm font-extrabold whitespace-nowrap transition-colors duration-100 ${
                  activeTab === 'about' || location.pathname === '/about'
                    ? 'bg-amber-100 text-amber-900 shadow-xs'
                    : 'text-slate-700 hover:text-amber-600 hover:bg-amber-50/80'
                }`}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-100 ${
                    hoveredMenu === 'about' ? 'rotate-180 text-amber-600' : 'text-slate-400'
                  }`}
                />
              </Link>

              <div
                className={`absolute top-full left-0 pt-1 w-72 z-50 transition-[opacity,transform] duration-100 ease-out origin-top ${
                  hoveredMenu === 'about'
                    ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                    : 'opacity-0 translate-y-1 pointer-events-none invisible'
                }`}
              >
                <div className="glass-dropdown rounded-2xl p-3 shadow-2xl border border-amber-100">
                  <div className="px-3 py-1.5 mb-1.5 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      About Our Preschool
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  </div>

                  <div className="space-y-1">
                    {aboutDropdownItems.map((item, idx) => {
                      const IconComp = item.icon;
                      return (
                        <Link
                          key={idx}
                          to="/about"
                          onClick={() => handleNavClick('about')}
                          aria-label={`Learn about ${item.title}`}
                          className="group flex items-start gap-2.5 p-2 rounded-xl hover:bg-amber-50/90 transition-colors duration-100"
                        >
                          <div className={`p-2 rounded-lg ${item.color} transition-transform duration-100 group-hover:scale-105`}>
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors duration-100">
                              {item.title}
                            </h4>
                            <p className="text-[10px] text-slate-500 line-clamp-1">{item.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="relative"
              onMouseEnter={() => {
                setHoveredMenu('campus');
                prefetchRoute('campus');
              }}
              onMouseLeave={() => setHoveredMenu(null)}
            >
              <Link
                to="/campus"
                onFocus={() => prefetchRoute('campus')}
                onClick={() => handleNavClick('campus')}
                aria-label="Campus and Child Safety Infrastructure"
                className={`flex items-center gap-1 px-2.5 xl:px-4 py-2 xl:py-2.5 rounded-2xl text-xs xl:text-sm font-extrabold whitespace-nowrap transition-colors duration-100 ${
                  activeTab === 'campus' || location.pathname === '/campus'
                    ? 'bg-amber-100 text-amber-900 shadow-xs'
                    : 'text-slate-700 hover:text-amber-600 hover:bg-amber-50/80'
                }`}
              >
                <span>Campus & Safety</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-100 ${
                    hoveredMenu === 'campus' ? 'rotate-180 text-amber-600' : 'text-slate-400'
                  }`}
                />
              </Link>

              <div
                className={`absolute top-full left-0 pt-1 w-80 z-50 transition-[opacity,transform] duration-100 ease-out origin-top ${
                  hoveredMenu === 'campus'
                    ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                    : 'opacity-0 translate-y-1 pointer-events-none invisible'
                }`}
              >
                <div className="glass-dropdown rounded-2xl p-3 shadow-2xl border border-amber-100">
                  <div className="px-3 py-1.5 mb-1.5 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Campus & Infrastructure
                    </span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  </div>

                  <div className="space-y-1">
                    {campusDropdownItems.map((item, idx) => {
                      const IconComp = item.icon;
                      return (
                        <Link
                          key={idx}
                          to="/campus"
                          onClick={() => handleNavClick('campus')}
                          aria-label={`Explore ${item.title}`}
                          className="group flex items-start gap-2.5 p-2 rounded-xl hover:bg-amber-50/90 transition-colors duration-100"
                        >
                          <div className={`p-2 rounded-lg ${item.color} transition-transform duration-100 group-hover:scale-105`}>
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors duration-100">
                              {item.title}
                            </h4>
                            <p className="text-[10px] text-slate-500 line-clamp-1">{item.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/gallery"
              onMouseEnter={() => prefetchRoute('gallery')}
              onFocus={() => prefetchRoute('gallery')}
              onClick={() => handleNavClick('gallery')}
              aria-label="EuroKids Preschool Gwalior Photo Gallery"
              className={`flex items-center gap-1.5 px-2.5 xl:px-4 py-2 xl:py-2.5 rounded-2xl text-xs xl:text-sm font-extrabold whitespace-nowrap transition-colors duration-100 ${
                activeTab === 'gallery' || location.pathname === '/gallery'
                  ? 'bg-amber-100 text-amber-900 shadow-xs'
                  : 'text-slate-700 hover:text-amber-600 hover:bg-amber-50/80'
              }`}
            >
              <ImageIcon className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Photo Gallery</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openBookVisit}
              aria-label="Book a campus walkthrough visit"
              className="hidden sm:flex items-center gap-1.5 px-3 xl:px-4 py-2 xl:py-2.5 rounded-2xl text-xs font-extrabold text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 transition-[background-color,transform] duration-100 hover:scale-105 active:scale-95 shadow-xs whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-amber-600 shrink-0" />
              <span>Book Visit</span>
            </button>

            <button
              type="button"
              onClick={openEnquiryDrawer}
              aria-label="Open admission enquiry form"
              className="hidden min-[380px]:flex items-center gap-1.5 px-3 sm:px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-2xl text-[11px] sm:text-xs font-black text-white bg-gradient-to-r from-amber-500 via-amber-600 to-rose-500 hover:from-amber-600 hover:to-rose-600 shadow-md hover:shadow-lg transition-[transform,box-shadow] duration-100 hover:scale-105 active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              <span className="sm:hidden">Enquire</span>
              <span className="hidden sm:inline">Admissions Open</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors duration-100 cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <MenuIcon className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav aria-label="Mobile navigation" className="lg:hidden bg-white border-b border-amber-100 shadow-xl max-h-[calc(100dvh-100px)] overflow-y-auto">
          <div className="p-4 space-y-1.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              <Link
                to="/"
                onClick={() => handleNavClick('home')}
                aria-label="Home"
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-amber-50"
              >
                Home
              </Link>
              <Link
                to="/programs"
                onTouchStart={() => prefetchRoute('programs')}
                onClick={() => handleNavClick('programs')}
                aria-label="Programs"
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-amber-50"
              >
                Programs
              </Link>
              <Link
                to="/about"
                onTouchStart={() => prefetchRoute('about')}
                onClick={() => handleNavClick('about')}
                aria-label="About Us"
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-amber-50"
              >
                About Us
              </Link>
              <Link
                to="/admissions"
                onTouchStart={() => prefetchRoute('admissions')}
                onClick={() => handleNavClick('admissions')}
                aria-label="Admissions and Downloads"
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-amber-50"
              >
                Admissions & Downloads
              </Link>
              <Link
                to="/campus"
                onTouchStart={() => prefetchRoute('campus')}
                onClick={() => handleNavClick('campus')}
                aria-label="Campus and Safety"
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-amber-50"
              >
                Campus & Safety
              </Link>
              <Link
                to="/gallery"
                onTouchStart={() => prefetchRoute('gallery')}
                onClick={() => handleNavClick('gallery')}
                aria-label="Photo Gallery"
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-amber-50"
              >
                Photo Gallery
              </Link>
              <Link
                to="/feedbacks"
                onTouchStart={() => prefetchRoute('feedbacks')}
                onClick={() => handleNavClick('feedbacks')}
                aria-label="Parent Reviews"
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-amber-50"
              >
                Parent Reviews
              </Link>
              <Link
                to="/contact"
                onTouchStart={() => prefetchRoute('contact')}
                onClick={() => handleNavClick('contact')}
                aria-label="Contact Us"
                className="block px-4 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-amber-50"
              >
                Contact Us
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-label="Book a campus visit"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openBookVisit();
                }}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-amber-600" />
                <span>Book Visit</span>
              </button>

              <button
                type="button"
                aria-label="Open admission enquiry form"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openEnquiryDrawer();
                }}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-amber-500 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Enquire Now</span>
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
