import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { GalleryImage } from '../types';
import { getImageDimensions } from '../utils/imageDimensions';

export const GalleryPage: React.FC = () => {
  const { galleryItems } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const categories = ['All', 'Campus', 'Classrooms', 'Curriculum', 'Activities'];

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="space-y-12 py-6 md:py-10">
      {/* HERO BANNER */}
      <section className="bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-300 rounded-3xl p-5 sm:p-8 md:p-12 text-slate-900 border-4 border-white shadow-xl">
        <div className="max-w-3xl space-y-4">
          <span className="bg-white/90 text-rose-900 text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-rose-200">
            Life at EuroKids
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            <span className="sr-only">EuroKids Preschool Gwalior Photo Gallery — </span>
            Moments of Joy, Discovery & Creativity
          </h1>
          <p className="text-base text-slate-800 font-medium leading-relaxed">
            Browse through our classroom learning sessions, outdoor play moments, storytelling circles, and creative art workshops.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTER TABS */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            aria-label={`Filter gallery photos by ${cat}`}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-colors duration-100 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-amber-100 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAST CSS GRID LAYOUT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const imgDims = getImageDimensions(item.image);
          return (
          <div
            key={item.id}
            onClick={() => setLightboxImage(item)}
            className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-md cursor-pointer group hover:-translate-y-1 hover:shadow-xl transition-[transform,box-shadow] duration-150"
          >
            <div className="relative h-64 overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={`EuroKids Preschool Gwalior ${item.category.toLowerCase()} — ${item.title}`}
                width={imgDims?.width}
                height={imgDims?.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              <span className="absolute top-3 left-3 bg-white/95 text-slate-900 text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-xs">
                {item.category}
              </span>
            </div>
            <div className="p-4">
              <h3 className="text-base font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors duration-100">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{item.caption}</p>
            </div>
          </div>
          );
        })}
      </div>

      {/* INSTANT LIGHTBOX MODAL */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-4 shadow-2xl relative overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-900/85 text-white hover:bg-slate-900 transition-colors duration-100 z-10 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="rounded-2xl overflow-hidden max-h-[68dvh] mb-4 bg-slate-900">
              <img
                src={lightboxImage.image}
                alt={`EuroKids Preschool Gwalior — ${lightboxImage.title}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-2">
              <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-2.5 py-0.5 rounded-md uppercase">
                {lightboxImage.category}
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">{lightboxImage.title}</h3>
              <p className="text-xs text-slate-600 mt-1">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
