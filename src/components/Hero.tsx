import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: string;
  image: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  imagePosition?: string;
  scrim: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-anillo',
    image: '/baner-anillos-hero.avif',
    title: 'ALIANZAS FABRICADAS EN NUESTRO TALLER',
    description: 'Piezas a medida en oro 18kt y plata 925 con grabado artesanal incluido.',
    ctaText: 'VER ALIANZAS',
    ctaHref: '#categories',
    imagePosition: 'object-[70%_center] sm:object-center',
    scrim: 'bg-gradient-to-r from-black/65 via-black/30 to-transparent sm:from-black/60 sm:via-black/25 sm:to-transparent',
  },
  {
    id: 'slide-casio',
    image: '/hero-banner-casio.jpg',
    title: 'CASIO, G-SHOCK Y EDIFICE',
    description: 'Línea original con garantía oficial y respaldo técnico directo en Río Grande.',
    ctaText: 'VER RELOJES',
    ctaHref: '#watches',
    imagePosition: 'object-center',
    scrim: 'bg-gradient-to-r from-black/70 via-black/35 to-transparent sm:from-black/65 sm:via-black/30 sm:to-transparent',
  },
  {
    id: 'slide-taller',
    image: '/hero2.avif',
    title: 'REPARACIÓN, GRABADO Y RESTAURACIÓN',
    description: 'Servicio en taller propio respaldado por más de 40 años de oficio.',
    ctaText: 'VER TALLER',
    ctaHref: '#workshop',
    imagePosition: 'object-center',
    scrim: 'bg-gradient-to-r from-black/65 via-black/30 to-transparent sm:from-black/60 sm:via-black/25 sm:to-transparent',
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  // Auto-play timer (6 seconds per slide)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  return (
    <section 
      id="hero" 
      className="relative w-full h-[calc(100dvh-150px)] min-h-[540px] max-h-[760px] bg-[#181716] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* SLIDES (BACKGROUND IMAGE + BESPOKE POSITIONED TEXT OVERLAY) */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
              isActive ? 'opacity-100 scale-100 z-10 pointer-events-auto' : 'opacity-0 scale-105 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with increased brightness and life */}
            <img
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full object-cover opacity-85 sm:opacity-90 transition-opacity ${
                slide.imagePosition || 'object-center'
              }`}
            />

            {/* Softened lateral scrim: preserves high text contrast without crushing photographic details */}
            <div className={`absolute inset-0 pointer-events-none ${slide.scrim}`} />
            {/* Gentle vertical vignette to anchor header and controls */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/40 pointer-events-none" />

            {/* Text Overlay with Identical Height & Left Alignment Across All Slides */}
            <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col pointer-events-none">
              <div className="w-full h-full flex flex-col justify-start items-start pt-12 sm:pt-16 lg:pt-20">
                <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg text-left pointer-events-auto">
                  <h1 className="font-heading text-white text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight tracking-tight mb-4 sm:mb-5 drop-shadow-md">
                    {slide.title}
                  </h1>
                  <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed font-light drop-shadow-sm mb-5 sm:mb-6">
                    {slide.description}
                  </p>
                  <a
                    href={slide.ctaHref}
                    className="inline-flex items-center justify-center px-7 py-3 bg-[#9A0602] hover:bg-[#7E0502] text-[#FEFEFE] font-body text-xs font-semibold tracking-[0.18em] uppercase rounded-full transition-all duration-150 ease-out shadow-md hover:scale-[1.02] active:scale-95 w-fit"
                  >
                    <span>{slide.ctaText}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* BOTTOM-LEFT SQUARE ARROW CONTROLS (PANDORA STYLE: [ ← ] [ → ]) */}
      <div className="absolute bottom-8 left-6 sm:bottom-12 sm:left-12 lg:left-20 z-30 flex items-center gap-3">
        <button
          onClick={prevSlide}
          aria-label="Slide anterior"
          className="w-11 h-11 border border-white/80 hover:bg-white/20 text-white flex items-center justify-center transition-all duration-200 active:scale-95 backdrop-blur-sm"
        >
          <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Slide siguiente"
          className="w-11 h-11 border border-white/80 hover:bg-white/20 text-white flex items-center justify-center transition-all duration-200 active:scale-95 backdrop-blur-sm"
        >
          <ChevronRight className="w-5 h-5 stroke-[1.5]" />
        </button>
      </div>

    </section>
  );
}
