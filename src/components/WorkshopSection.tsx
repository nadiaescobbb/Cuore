import { getWaLink } from '../constants/wa';

export function WorkshopSection() {
  return (
    <section className="w-full bg-[#FEFEFE] relative pt-20 md:pt-24 lg:pt-28 pb-24 md:pb-32 border-t border-[#E8E8E6]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 w-full">

          {/* CARD 1 - FABRICACIÓN PROPIA / ALIANZAS */}
          <div id="workshop" className="flex flex-col w-full overflow-hidden bg-[#F7F7F6] border border-[#E8E8E6]">
            {/* Top Image */}
            <div className="w-full aspect-[4/3] relative overflow-hidden bg-[#E8E8E6]">
              <img
                loading="lazy"
                src="/alianzasrepair.avif"
                alt="Trabajo artesanal de alianzas en el taller de Cuore"
                className="w-full h-full object-cover object-[center_80%] transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            {/* Bottom Card Content */}
            <div className="w-full p-8 md:p-10 flex flex-col justify-between flex-1 items-start text-left gap-6">
              <div className="flex flex-col items-start gap-3 md:gap-4">
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#9A0602]">
                  Fabricación Propia
                </span>

                <h2 className="font-heading text-3xl md:text-4xl font-normal leading-tight text-[#111111]">
                  Alianzas en oro 18kt, plata y combinaciones a medida
                </h2>

                <p className="font-body text-sm md:text-base text-[#333330] leading-relaxed">
                  Elegís el metal noble, la medida exacta y el grabado personalizado. Cada par se elabora artesanalmente en nuestro taller de Río Grande.
                </p>
              </div>

              {/* CTA Button */}
              <a
                href={getWaLink("Hola Cuore, quería cotizar alianzas")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cotizar alianzas por WhatsApp"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#9A0602] hover:bg-[#7E0502] text-[#FEFEFE] font-body text-tag font-semibold tracking-[0.16em] uppercase rounded-full transition-all duration-150 ease-linear shadow-md hover:scale-[1.02] active:scale-95 focus-visible:outline-accent mt-2"
              >
                Cotizar alianzas
              </a>
            </div>
          </div>

          {/* CARD 2 - REPARACIONES */}
          <div id="repairs" className="flex flex-col w-full overflow-hidden bg-[#F7F7F6] border border-[#E8E8E6]">
            {/* Top Image */}
            <div className="w-full aspect-[4/3] relative overflow-hidden bg-[#E8E8E6]">
              <img
                loading="lazy"
                src="/repair_workshop.png"
                alt="Servicio de reparación de joyas en Cuore"
                className="w-full h-full object-cover object-[center_65%] transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            {/* Bottom Card Content */}
            <div className="w-full p-8 md:p-10 flex flex-col justify-between flex-1 items-start text-left gap-6">
              <div className="flex flex-col items-start gap-3 md:gap-4">
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#9A0602]">
                  Servicio Técnico & Restauración
                </span>

                <h2 className="font-heading text-3xl md:text-4xl font-normal leading-tight text-[#111111]">
                  Reparamos las piezas que más querés usar
                </h2>

                <p className="font-body text-sm md:text-base text-[#333330] leading-relaxed">
                  Especialistas en joyas de plata y oro. Ajustes de tamaño, soldaduras, engastes y pulidos con garantía propia en el acto o taller local.
                </p>
              </div>

              {/* CTA Button */}
              <a
                href={getWaLink("Hola Cuore, quería consultar por una reparación")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Consultá por una reparación por WhatsApp"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#9A0602] hover:bg-[#7E0502] text-[#FEFEFE] font-body text-tag font-semibold tracking-[0.16em] uppercase rounded-full transition-all duration-150 ease-linear shadow-md hover:scale-[1.02] active:scale-95 focus-visible:outline-accent mt-2"
              >
                Consulta por reparación
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
