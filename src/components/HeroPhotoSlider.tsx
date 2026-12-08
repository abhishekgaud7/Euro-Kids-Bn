import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { getImageDimensions } from '../utils/imageDimensions';

export interface PhotoSlide {
  id: string;
  image: string;
  caption: string;
  tag: string;
}

const PHOTO_SLIDES: PhotoSlide[] = [
  {
    id: 'slide-1',
    image: '/images/slider/slide1.jpg',
    caption: 'Warm Namaste Greetings & Morning Values in Classroom',
    tag: 'Balwant Nagar Campus'
  },
  {
    id: 'slide-2',
    image: '/images/slider/slide2.jpg',
    caption: 'Proud of My Apple Drawing Worksheet in Nursery Class',
    tag: 'Sensory Art Zone'
  },
  {
    id: 'slide-3',
    image: '/images/slider/slide3.jpg',
    caption: 'Joyful Teacher Guidance & Dedicated Educator Care',
    tag: 'Learning Care'
  },
  {
    id: 'slide-4',
    image: '/images/slider/slide4.jpg',
    caption: 'Hands-on Number Puzzles & Phonics Activity',
    tag: 'Heureka Curriculum'
  },
  {
    id: 'slide-5',
    image: '/images/slider/slide5.jpg',
    caption: 'Building Block Towers & Motor Skills Play',
    tag: 'Playgroup Activity'
  },
  {
    id: 'slide-6',
    image: '/images/slider/slide6.jpg',
    caption: 'Distinguished Guests & Dignitaries Touring EuroKids Campus',
    tag: 'Grand Inauguration'
  },
  {
    id: 'slide-7',
    image: '/images/slider/slide7.jpg',
    caption: 'Auspicious Saraswati Vandana & Traditional Values at EuroKids',
    tag: 'Cultural Heritage'
  },
  {
    id: 'slide-8',
    image: '/images/slider/slide8.jpg',
    caption: 'Fine Motor Discovery & Color Stacking Logic Activities',
    tag: 'Montessori Play'
  },
  {
    id: 'slide-9',
    image: '/images/slider/slide9.jpg',
    caption: 'Hands-on Geometric Shapes & Sensory Cognitive Learning',
    tag: 'Early STEM'
  },
  {
    id: 'slide-10',
    image: '/images/slider/slide10.jpg',
    caption: 'Grand Inauguration Ceremony & Welcome Address at Balwant Nagar',
    tag: 'Milestone Celebration'
  }
];

export const HeroPhotoSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Preload only adjacent slides (next & prev) to keep initial load fast & clicks instant
  useEffect(() => {
    const nextIdx = (currentIndex + 1) % PHOTO_SLIDES.length;
    const prevIdx = (currentIndex - 1 + PHOTO_SLIDES.length) % PHOTO_SLIDES.length;
    [nextIdx, prevIdx].forEach((idx) => {
      const img = new Image();
      img.src = PHOTO_SLIDES[idx].image;
    });
  }, [currentIndex]);

  // Auto-slide effect every 4 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PHOTO_SLIDES.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % PHOTO_SLIDES.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + PHOTO_SLIDES.length) % PHOTO_SLIDES.length);
  };

  const currentSlide = PHOTO_SLIDES[currentIndex];
  const slideDims = getImageDimensions(currentSlide.image);

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-950 group w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* High-Resolution Side-by-Side Fixed Proportional Slider */}
      <div className="relative h-[230px] min-[400px]:h-[270px] sm:h-[360px] lg:h-[380px] xl:h-[420px] w-full overflow-hidden bg-slate-950">
        <img
          key={currentSlide.id}
          src={currentSlide.image}
          alt={`EuroKids Preschool Gwalior — ${currentSlide.caption} (${currentSlide.tag})`}
          width={slideDims?.width}
          height={slideDims?.height}
          loading={currentIndex === 0 ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={currentIndex === 0 ? 'high' : 'low'}
          className="w-full h-full object-cover object-center transition-opacity duration-150"
        />

        <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-20 flex items-center gap-2">
          <span className="bg-amber-400 text-slate-950 text-[10px] sm:text-[11px] font-black px-2.5 sm:px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5 uppercase tracking-wider">
            <Camera className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-950" />
            <span>EuroKids Campus</span>
          </span>
          <span className="bg-slate-900/85 text-white text-[11px] font-bold px-2.5 py-1 rounded-full hidden sm:inline-block border border-white/20">
            {currentSlide.tag}
          </span>
        </div>

        <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-20 bg-slate-900/85 text-white text-[11px] sm:text-xs font-black px-2.5 sm:px-3 py-1 rounded-full border border-white/20 shadow-md">
          {currentIndex + 1} / {PHOTO_SLIDES.length}
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={goToPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-2xl bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center border border-white/20 shadow-xl transition-transform duration-100 opacity-85 hover:opacity-100 hover:scale-105 cursor-pointer"
          aria-label="Previous Photo"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={goToNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-2xl bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center border border-white/20 shadow-xl transition-transform duration-100 opacity-85 hover:opacity-100 hover:scale-105 cursor-pointer"
          aria-label="Next Photo"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Caption & Dot Indicators */}
        <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pt-10 pb-3.5 px-5 flex flex-col items-center text-center">
          <p className="text-xs sm:text-sm font-black text-white tracking-wide max-w-xl mb-2 drop-shadow-md">
            {currentSlide.caption}
          </p>

          <div className="flex items-center gap-1.5">
            {PHOTO_SLIDES.map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-150 cursor-pointer ${
                  currentIndex === idx ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
