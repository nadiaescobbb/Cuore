import { useState, useCallback, useEffect } from 'react';

import { watches } from '../data/watches';
import useEmblaCarousel from 'embla-carousel-react';
import { getWaLink } from '../constants/wa';
import { ImageOverlay } from './ImageOverlay';
import { GalleryModal } from './GalleryModal';

const BRANDS = ['Casio', 'Bulova', 'Festina', 'Orient', 'Tissot', 'Swatch', 'Citizen', 'Tommy Hilfiger', 'Seiko', 'Ferrari', 'Hummer', 'Hugo Boss', 'Tressa', 'Montreal', 'Máxima', 'Puma'];

export function WatchSection() {

  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: 'start', 
    containScroll: 'trimSnaps'
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(2);
  const [selectedGallery, setSelectedGallery] = useState<{title: string, images: string[], waMessage: string} | null>(null);

  useEffect(() => {
    const updateItemsPerPage = () => {
      setItemsPerPage(window.innerWidth >= 1024 ? 4 : 2);
    };
    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  const totalPages = Math.ceil(BRANDS.length / itemsPerPage);
  const activeDotIndex = Math.min(Math.floor(selectedIndex / itemsPerPage), Math.max(0, totalPages - 1));

  const scrollToPage = useCallback((pageIndex: number) => {
    if (emblaApi) emblaApi.scrollTo(pageIndex * itemsPerPage);
  }, [emblaApi, itemsPerPage]);

  const handleProgressClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const progress = Math.max(0, Math.min(1, clickX / rect.width));
    const pageIndex = Math.min(Math.floor(progress * totalPages), totalPages - 1);
    scrollToPage(pageIndex);
  }, [totalPages, scrollToPage]);

  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section id="watches" className="w-full bg-[#FEFEFE] text-[#111111] border-t border-[#E8E8E6] py-20 md:py-24 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20">
      
      {/* Section Header */}
      <div className="w-full text-center mb-12 lg:mb-16">
        <h2 className="font-heading text-4xl md:text-5xl font-normal text-[#111111]">
          Marcas y relojería fina
        </h2>
      </div>

      {/* Brands Carousel */}
      <div className="w-full max-w-5xl mx-auto mb-16">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex backface-hidden touch-pan-y flex-row -ml-4 md:-ml-8">
            {BRANDS.map((brand, index) => (
              <div 
                key={index} 
                className="flex-none min-w-0 w-1/2 lg:w-1/4 pl-4 md:pl-8"
              >
                <div className="flex items-center justify-center text-center whitespace-nowrap w-full font-marquee uppercase font-bold tracking-[0.04em] text-2xl md:text-3xl text-[#111111] leading-none select-none cursor-grab active:cursor-grabbing hover:text-[#9A0602] transition-colors duration-200">
                  <span>{brand}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center mt-8 w-full px-4">
          <div 
            className="w-full max-w-xs h-8 flex items-center cursor-pointer group"
            onClick={handleProgressClick}
            role="progressbar"
            aria-valuenow={activeDotIndex + 1}
            aria-valuemin={1}
            aria-valuemax={totalPages}
            aria-label="Progreso del carousel de marcas"
          >
            <div className="w-full h-1 bg-[#111111]/15 rounded-full relative overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-[#9A0602] transition-all duration-300 ease-in-out rounded-full"
                style={{ width: `${((activeDotIndex + 1) / totalPages) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Watch Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-md md:max-w-2xl lg:max-w-none mx-auto md:auto-rows-[550px] lg:auto-rows-[600px]">
        {watches.map((watch) => {
          const content = (
            <>
              <img 
                loading="lazy"
                src={watch.image} 
                alt={`Reloj ${watch.title}`}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
              />
              <ImageOverlay className="group-hover:opacity-80 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-6 z-10 flex flex-col px-6 md:px-8">
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] bg-[#9A0602] text-[#FEFEFE] px-3 py-1 rounded-full w-fit mb-3 shadow-sm">
                  {watch.category}
                </span>
                <h3 className="font-heading text-3xl md:text-4xl text-white font-normal leading-snug drop-shadow-md">
                  {watch.title}
                </h3>
                {watch.galleryImages && (
                  <span className="mt-4 inline-flex items-center text-tag font-body font-semibold uppercase tracking-[0.18em] text-white/90 group-hover:text-white transition-colors duration-200">
                    Ver colección completa
                  </span>
                )}
              </div>
            </>
          );

          if (watch.galleryImages) {
            return (
              <button
                key={watch.id}
                onClick={() => setSelectedGallery({ title: watch.title, images: watch.galleryImages!, waMessage: watch.waMessage })}
                className="group relative flex flex-col focus-visible:outline-accent overflow-hidden min-h-[450px] md:min-h-0 text-left cursor-pointer shadow-sm"
                aria-label={`Ver colección de relojes ${watch.title}`}
              >
                {content}
              </button>
            );
          }

          return (
            <a 
              key={watch.id}
              href={getWaLink(watch.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col focus-visible:outline-accent overflow-hidden min-h-[450px] md:min-h-0 shadow-sm"
              aria-label={`Consultar por reloj ${watch.title} en WhatsApp`}
            >
              {content}
            </a>
          );
        })}
      </div>
      </div>

      <GalleryModal
        isOpen={!!selectedGallery}
        onClose={() => setSelectedGallery(null)}
        title={selectedGallery?.title || ''}
        images={selectedGallery?.images || []}
        waMessage={selectedGallery?.waMessage || ''}
      />
    </section>
  );
}
