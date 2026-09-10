import { SwatchCard } from './ui/SwatchCard';
import { swatchItems } from '../data/swatches';

export function TrustSection() {
  return (
    <section id="trust" className="bg-[#FEFEFE] relative pt-20 md:pt-24 lg:pt-28 pb-24 md:pb-32">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20">
        
        {/* Encabezado de Sección */}
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-normal leading-tight text-[#111111]">
            Por qué elegir Cuore
          </h2>
        </div>

        {/* Muestrario Grid (6 columnas en desktop, 1 columna en mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 md:gap-6 w-full items-stretch">
          {swatchItems.map((item) => (
            <SwatchCard
              key={item.id}
              label={item.label}
              title={item.title}
              description={item.description}
              bgColor={item.bgColor}
              textColor={item.textColor}
              labelColor={item.labelColor}
              borderColor={item.borderColor}
              colSpanClass={item.colSpanClass}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
