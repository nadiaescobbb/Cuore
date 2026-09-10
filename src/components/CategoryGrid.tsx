import { categories } from '../data/categories';
import { getWaLink } from '../constants/wa';

export function CategoryGrid() {
  const jewelryCategories = categories.filter(cat => cat.id !== 'relojes');

  return (
    <div className="w-full bg-[#F7F7F6]">
      <section id="categories" className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 py-20 md:py-24 lg:py-28">
        
        {/* Encabezado */}
        <div className="w-full flex flex-col items-center text-center mb-12 md:mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-normal leading-tight text-[#111111]">
            Catálogo de joyas
          </h2>
        </div>

        {/* Grilla Simétrica 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-6xl mx-auto">
          {jewelryCategories.map((category) => (
            <a
              key={category.id}
              href={getWaLink(category.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col w-full aspect-[4/3] focus-visible:outline-accent overflow-hidden shadow-sm"
            >
              {/* Imagen de fondo */}
              <img 
                loading="lazy"
                src={category.image} 
                alt={`${category.name} en Cuore joyería`} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" 
              />
              
              {/* Overlay oscuro gradiente uniforme para contraste WCAG AA */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 transition-colors duration-300 pointer-events-none" />

              {/* Texto centrado en la imagen */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-8 text-center pointer-events-none z-10">
                <h3 className="font-heading text-3xl md:text-4xl font-normal text-white mb-2 drop-shadow-md">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="font-body text-sm md:text-base text-white/90 max-w-xs leading-relaxed drop-shadow-sm">
                    {category.description}
                  </p>
                )}
              </div>
            </a>
          ))}
        </div>

      </section>
    </div>
  );
}
