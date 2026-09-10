import { getWaLink } from '../constants/wa';

export function HistorySection() {
  return (
    <section id="history" className="w-full grid grid-cols-1 lg:grid-cols-2 lg:h-[calc(100vh-130px)] lg:min-h-[500px] lg:max-h-[620px] overflow-hidden">
      {/* Left Column: Warm Light Editorial Panel */}
      <div className="bg-[#F5F2EB] px-6 sm:px-12 lg:px-14 xl:px-18 py-8 sm:py-10 lg:py-12 flex flex-col justify-center text-left">
        <div className="max-w-lg">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#9A0602] mb-2 sm:mb-3 block">
            Local Físico & Tradición
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[34px] xl:text-[40px] font-normal leading-tight tracking-tight text-[#111111] mb-3 sm:mb-4">
            Más de 40 años de trayectoria
          </h2>

          <div className="space-y-3 font-body text-sm sm:text-base text-[#333330] leading-relaxed mb-6 sm:mb-7">
            <p>
              Más de 40 años de trayectoria en un rubro que conocemos y queremos en Río Grande, Tierra del Fuego.
            </p>
            <p className="text-[#666663]">
              Atención cercana en nuestro local de Av. Belgrano 616, taller propio de orfebrería y respaldo directo en cada pieza que fabricamos y reparamos.
            </p>
          </div>

          <a
            href={getWaLink("Hola Cuore, quería consultar por la historia y atención en el local de Av. Belgrano")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-7 py-3 bg-[#9A0602] hover:bg-[#7E0502] text-[#FEFEFE] font-body text-tag font-semibold tracking-[0.16em] uppercase rounded-full transition-all duration-150 ease-out shadow-md hover:scale-[1.02] active:scale-95 w-fit focus-visible:outline-[#9A0602]"
          >
            Visitar o consultar por WhatsApp
          </a>
        </div>
      </div>

      {/* Right Column: Full-Bleed Storefront Photo with Hero-like Softened Treatment & Centered Heart Sign */}
      <div className="relative w-full h-[320px] sm:h-[400px] lg:h-full overflow-hidden bg-[#181716]">
        <img
          loading="lazy"
          src="/cuore.frente.jpeg"
          alt="Frente del local real de Cuore Joyería y Relojería en Río Grande, Tierra del Fuego"
          className="w-full h-full object-cover object-[18%_30%] opacity-85 sm:opacity-90 transition-opacity"
        />
        {/* Soft, Calming Neutral Vignette Scrim (identical to Hero effect) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/20 pointer-events-none" />
      </div>
    </section>
  );
}
