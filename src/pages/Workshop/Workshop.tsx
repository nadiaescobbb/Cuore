import "./Workshop.css";
import { MAPS_URL, whatsappLink } from "../Christmas/christmasContact";

const services = [
  {
    name: "Arreglar una joya",
    detail: "Soldaduras, ajustes de medida, restauración y pulido.",
    message: "Hola Cuore, quiero consultar por el arreglo de una joya.",
    image: "/optimized/products/taller-ajuste-medida.webp",
    alt: "Anillo plateado con una piedra en el medidor de anillos del taller",
    position: "50% 40%",
  },
  {
    name: "Hacer una joya",
    detail: "Alianzas y otras piezas, en plata 925 y oro 18 kt.",
    message: "Hola Cuore, quiero consultar por una joya hecha en el taller.",
    image: "/optimized/products/anillo-sello-catalogo.webp",
    alt: "Anillo sello dorado",
    position: "50% 50%",
  },
  {
    name: "Pila, malla o cristal",
    detail:
      "También agujas, pernos, cubre asa y cierres. No reparamos la maquinaria del reloj.",
    message:
      "Hola Cuore, quiero consultar por un cambio de pila, malla o cristal para mi reloj.",
    image: "/optimized/products/taller-reloj-agujas.webp",
    alt: "Colocación de una aguja con pinza en un reloj de esfera azul",
    position: "50% 25%",
  },
];

function Workshop() {
  return (
    <main className="workshop">
      {/* APERTURA */}
      <section className="ws-container ws-intro" aria-labelledby="ws-title">
        <img
          src="/optimized/products/alianzas-estuche-960.webp"
          srcSet="/optimized/products/alianzas-estuche-960.webp 960w, /optimized/products/alianzas-estuche.webp 1920w"
          sizes="(max-width: 760px) 150vw, 800px"
          alt="Par de alianzas en un estuche de Cuore"
          width={1920}
          height={1280}
          fetchPriority="high"
        />

        <div className="ws-intro__copy">
          <h1 id="ws-title">Taller de joyería propio</h1>

          <p>
            Nuestro orfebre arregla, restaura y fabrica joyas en plata 925 y oro
            18&nbsp;kt, acá en Río&nbsp;Grande.
          </p>

          <a
            className="workshop-button"
            href={whatsappLink(
              "Hola Cuore, quiero consultar por el taller de joyería.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </section>

      {/* SERVICIOS */}
      <section
        className="ws-container ws-services"
        aria-labelledby="ws-services-title"
      >
        <div className="ws-services__head">
          <h2 id="ws-services-title">¿Qué necesitás?</h2>

          <p>
            Contanos por WhatsApp. Si es para arreglar, mandanos una foto de la
            pieza.
          </p>
        </div>

        <div className="ws-services__grid">
          {services.map((service) => (
            <a
              key={service.name}
              className="ws-service"
              href={whatsappLink(service.message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={service.image}
                alt={service.alt}
                style={{ objectPosition: service.position }}
                loading="lazy"
                decoding="async"
              />
              <span className="ws-service__name">{service.name}</span>
              <span className="ws-service__detail">{service.detail}</span>
              <span className="ws-service__action">Consultar</span>
            </a>
          ))}
        </div>
      </section>

      {/* LOCAL */}
      <section
        className="ws-container ws-store"
        aria-labelledby="ws-store-title"
      >
        <img
          src="/hero-1200.webp"
          srcSet="/hero-640.webp 640w, /hero-1200.webp 1200w, /hero.webp 2400w"
          sizes="(max-width: 760px) 150vw, min(100vw - 96px, 1344px)"
          alt="Frente del local de Cuore en Av. Manuel Belgrano 616, Río Grande"
          width={2400}
          height={960}
          loading="lazy"
          decoding="async"
        />

        <div className="ws-store__data">
          <h2 id="ws-store-title">Traé tu pieza o tu reloj</h2>

          <div>
            <p className="ws-store__address">
              Av.&nbsp;Manuel&nbsp;Belgrano&nbsp;616, Río&nbsp;Grande
            </p>

            <p>
              Lunes a sábados
              <br />
              10:00 a 13:00 y 16:00 a 20:30&nbsp;hs
            </p>

            <div className="ws-store__actions">
              <a
                className="workshop-button workshop-button--ghost"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar
              </a>

              <a
                className="ws-link"
                href={whatsappLink(
                  "Hola Cuore, quiero consultar por el taller.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribir antes por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Workshop;
