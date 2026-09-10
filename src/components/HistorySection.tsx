import { getWaLink } from '../constants/wa';

export function HistorySection() {
  return (
    <section id="history" className="w-full bg-[#FEFEFE] py-20 md:py-24 lg:py-28 border-t border-[#E8E8E6]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Real Storefront Photo */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-[3px] shadow-sm border border-[#E8E8E6]">
            <img
              loading="lazy"
              src="/cuore.frente.jpeg"
              alt="Frente del local real de Cuore Joyería y Relojería en Río Grande, Tierra del Fuego"
              className="w-full h-full object-cover aspect-[4/3] transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          {/* Right Column: Institutional Copy */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#9A0602] mb-3 block">
              Local Físico & Tradición
            </span>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-[#111111] mb-6">
              Más de 40 años de trayectoria
            </h2>

            <p className="font-body text-base md:text-lg text-[#333330] leading-relaxed mb-6">
              Más de 40 años de trayectoria en un rubro que conocemos y queremos en Río Grande, Tierra del Fuego.
            </p>

            <p className="font-body text-sm md:text-base text-[#666663] leading-relaxed mb-8">
              Atención cercana en nuestro local de Av. Belgrano 616, taller propio de orfebrería y respaldo directo en cada pieza que fabricamos y reparamos.
            </p>

            <a
              href={getWaLink("Hola Cuore, quería consultar por la historia y atención en el local")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 min-h-[48px] bg-[#9A0602] hover:bg-[#7E0502] text-[#FEFEFE] font-body text-tag font-semibold tracking-[0.16em] uppercase rounded-full transition-all duration-150 ease-out shadow-md hover:scale-[1.02] active:scale-95 focus-visible:outline-[#9A0602] focus-visible:outline-offset-4"
            >
              Visitar o consultar por WhatsApp
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
