import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: string;
  image: string;
  title: string;
  description: string;
  imagePosition?: string;
  containerPosition: string;
  textAlign: string;
  contentWidth: string;
  scrim: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-anillo',
    image: '/baner-anillos-hero.avif',
    title: 'LA FORMA DE UN SÍ ETERNO',
    description: 'Alianzas y anillos de compromiso creados con metales nobles y dedicación artesanal.',
    // Mobile focal point shifts slightly right towards the ring so it stays uncropped
    imagePosition: 'object-[70%_center] sm:object-center',
    // Position text on the left/center-left, keeping the entire right half (ring) completely unobstructed
    containerPosition: 'justify-start sm:justify-center items-start pt-14 sm:pt-0',
    textAlign: 'text-left',
    contentWidth: 'max-w-sm sm:max-w-md lg:max-w-lg',
    scrim: 'bg-gradient-to-r from-black/85 via-black/50 to-transparent sm:from-black/80 sm:via-black/45 sm:to-black/20',
  },
  {
    id: 'slide-casio',
    image: '/hero-banner-casio.jpg',
    title: 'PRECISIÓN Y ESTILO EN TU MUÑECA',
    description: 'Colección de Casio, G-Shock y Edifice con precisión técnica y respaldo oficial.',
    imagePosition: 'object-center',
    // Placed in upper-left to sit over model's shoulder/negative space, completely avoiding the CASIO logo below and clearing the face -> arm -> watch visual flow
    containerPosition: 'justify-start items-start pt-10 sm:pt-14 lg:pt-16',
    textAlign: 'text-left',
    contentWidth: 'max-w-xs sm:max-w-md lg:max-w-lg',
    scrim: 'bg-gradient-to-r from-black/90 via-black/50 to-transparent',
  },
  {
    id: 'slide-taller',
    image: '/hero2.avif',
    title: 'ARTE Y TRADICIÓN EN CADA PIEZA',
    description: 'Restauración, diseño a medida y fabricación propia con cuatro décadas de oficio.',
    imagePosition: 'object-center',
    // Text on the left over neutral backdrop and cuff, leaving the centered diamond ring and Cuore logo in top-right completely clear
    containerPosition: 'justify-start sm:justify-center items-start pt-14 sm:pt-0',
    textAlign: 'text-left',
    contentWidth: 'max-w-sm sm:max-w-md lg:max-w-lg',
    scrim: 'bg-gradient-to-r from-black/85 via-black/45 to-transparent sm:from-black/80 sm:via-black/40 sm:to-black/20',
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
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full object-cover opacity-75 transition-opacity ${
                slide.imagePosition || 'object-center'
              }`}
            />

            {/* Slide-specific Scrim for maximum legibility without drowning product */}
            <div className={`absolute inset-0 pointer-events-none ${slide.scrim}`} />
            {/* Soft vertical gradient to anchor header and controls */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

            {/* Bespoke Text Overlay positioned per slide focal point */}
            <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col pointer-events-none">
              <div className={`w-full h-full flex flex-col ${slide.containerPosition}`}>
                <div className={`w-full ${slide.contentWidth} ${slide.textAlign} pointer-events-auto`}>
                  <h1 className="font-heading text-white text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight tracking-tight mb-4 sm:mb-5 drop-shadow-md">
                    {slide.title}
                  </h1>
                  <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed font-light drop-shadow-sm">
                    {slide.description}
                  </p>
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
