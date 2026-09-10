import { getWaLink } from '../constants/wa';

export function BenefitsSection() {
  return (
    <section id="benefits" className="w-full bg-[#F7F7F6] py-20 md:py-24 border-t border-[#E8E8E6]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20">
        
        {/* Header */}
        <div className="w-full text-center mb-12 lg:mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-normal leading-tight text-[#111111] mb-4">
            Servicios y garantías de confianza
          </h2>
          <p className="font-body text-base text-[#666663] max-w-xl mx-auto">
            Te brindamos atención personalizada y respaldo directo en Tierra del Fuego.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Item 1: COMPRAMOS ORO */}
          <div className="bg-[#FEFEFE] border border-[#E8E8E6] p-8 flex flex-col justify-between items-start text-left rounded-[3px] shadow-sm">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#9A0602] mb-3 block">
                Servicio Destacado
              </span>
              <h3 className="font-heading text-2xl font-normal text-[#111111] mb-2">
                Compramos Oro
              </h3>
              <p className="font-body text-sm text-[#333330] leading-relaxed">
                Tasación profesional y compra de oro con absoluta discreción, reserva y confianza en nuestro local de Río Grande.
              </p>
            </div>
            <a
              href={getWaLink("Hola Cuore, quería consultar por la compra/tasación de oro")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 text-tag font-body font-semibold uppercase tracking-[0.16em] text-[#9A0602] hover:text-[#7E0502] transition-colors"
            >
              Consultar tasación →
            </a>
          </div>

          {/* Item 2: ATENCIÓN ESPECIALIZADA */}
          <div className="bg-[#FEFEFE] border border-[#E8E8E6] p-8 flex flex-col justify-between items-start text-left rounded-[3px] shadow-sm">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#9A0602] mb-3 block">
                Asesoramiento
              </span>
              <h3 className="font-heading text-2xl font-normal text-[#111111] mb-2">
                Atención Especializada
              </h3>
              <p className="font-body text-sm text-[#333330] leading-relaxed">
                Te ayudamos a encontrar la joya o el reloj que estás buscando con asesoramiento personalizado y sin apuro.
              </p>
            </div>
            <a
              href={getWaLink("Hola Cuore, quería asesoramiento para elegir una pieza")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 text-tag font-body font-semibold uppercase tracking-[0.16em] text-[#9A0602] hover:text-[#7E0502] transition-colors"
            >
              Asesorarme por WhatsApp →
            </a>
          </div>

          {/* Item 3: ENVÍOS */}
          <div className="bg-[#FEFEFE] border border-[#E8E8E6] p-8 flex flex-col justify-between items-start text-left rounded-[3px] shadow-sm">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#9A0602] mb-3 block">
                Cobertura Provincial
              </span>
              <h3 className="font-heading text-2xl font-normal text-[#111111] mb-2">
                Envíos a toda la Provincia
              </h3>
              <p className="font-body text-sm text-[#333330] leading-relaxed">
                Realizamos envíos seguros a toda la provincia de Tierra del Fuego (Río Grande, Tolhuin y Ushuaia).
              </p>
            </div>
            <span className="mt-6 text-tag font-body font-semibold uppercase tracking-[0.16em] text-[#666663]">
              Tierra del Fuego
            </span>
          </div>

          {/* Item 4: CUOTAS SIN INTERÉS */}
          <div className="bg-[#FEFEFE] border border-[#E8E8E6] p-8 flex flex-col justify-between items-start text-left rounded-[3px] shadow-sm">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#9A0602] mb-3 block">
                Facilidades de Pago
              </span>
              <h3 className="font-heading text-2xl font-normal text-[#111111] mb-2">
                Cuotas Sin Interés
              </h3>
              <p className="font-body text-sm text-[#333330] leading-relaxed">
                Consultá por nuestras opciones de cuotas sin interés y diferentes medios de pago en el local.
              </p>
            </div>
            <a
              href={getWaLink("Hola Cuore, quería consultar por los medios de pago y cuotas")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 text-tag font-body font-semibold uppercase tracking-[0.16em] text-[#9A0602] hover:text-[#7E0502] transition-colors"
            >
              Consultar opciones →
            </a>
          </div>

          {/* Item 5: GARANTÍA DE CALIDAD Y CONFIANZA */}
          <div className="bg-[#FEFEFE] border border-[#E8E8E6] p-8 flex flex-col justify-between items-start text-left rounded-[3px] shadow-sm md:col-span-2 lg:col-span-2">
            <div>
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#9A0602] mb-3 block">
                Respaldo Directo
              </span>
              <h3 className="font-heading text-2xl font-normal text-[#111111] mb-2">
                Garantía de Calidad y Confianza
              </h3>
              <p className="font-body text-sm text-[#333330] leading-relaxed">
                Cada joya que fabricamos o reparamos cuenta con la garantía de calidad respaldada por nuestros más de 40 años de trayectoria continuos en Río Grande.
              </p>
            </div>
            <span className="mt-6 text-tag font-body font-semibold uppercase tracking-[0.16em] text-[#9A0602]">
              Respaldados por 40+ años
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
