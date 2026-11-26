
import "./Workshop.css";

const WHATSAPP_URL = "https://wa.me/5492964557378";

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

function Workshop() {
  return (
    <main className="workshop">
      {/* Hero */}
      <section className="workshop-hero">
        <div className="workshop-hero__image">
          <img
            src="/destacados-relojeria.webp"
            alt="Servicio técnico de relojería y joyas en Cuore"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <div className="workshop-hero__content">
          <h1 className="workshop-title">Taller propio</h1>

          <p className="workshop-text">
            Contamos con taller propio en nuestro local de Río Grande para
            fabricar alianzas a medida y reparar o restaurar tus joyas y
            relojes.
          </p>

          <a
            className="workshop-button"
            href={whatsappLink(
              "Hola Cuore, quiero consultar por el taller.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Consultar por WhatsApp</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Servicios */}
      <section
        className="workshop-services"
        aria-label="Servicios del taller"
      >
        <article className="workshop-service">
          <span className="workshop-eyebrow">A medida</span>

          <h2>Fabricación de alianzas</h2>

          <p className="workshop-text">
            Las hacemos desde cero en nuestro taller de Río Grande, en oro
            18 kt, plata o combinaciones, con medida exacta y grabado
            personalizado.
          </p>

          <a
            className="workshop-link"
            href={whatsappLink(
              "Hola Cuore, quiero consultar por alianzas a medida.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Consultar por alianzas</span>
            <span aria-hidden="true">→</span>
          </a>
        </article>

        <article className="workshop-service">
          <span className="workshop-eyebrow">Joyas y relojes</span>

          <h2>Reparación y servicio técnico</h2>

          <p className="workshop-text">
            Realizamos ajustes de tamaño, soldaduras, engastes, pulidos y
            servicio técnico de relojería sin mandar tus piezas afuera.
          </p>

          <a
            className="workshop-link"
            href={whatsappLink(
              "Hola Cuore, quiero consultar por reparación o restauración.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Consultar por una reparación</span>
            <span aria-hidden="true">→</span>
          </a>
        </article>
      </section>

      {/* Local */}
      <section className="workshop-location">
        <div className="workshop-location__image">
          <img
            src="/hero.webp"
            alt="Local y taller propio de Cuore en Av. Manuel Belgrano 616, Río Grande"
            loading="lazy"
          />
        </div>

        <div className="workshop-location__content">
          <h2>Traenos tu pieza a Av. Belgrano 616</h2>

          <p className="workshop-text">
            La revisamos juntos en el momento para decirte qué trabajo
            necesita, o escribinos antes por WhatsApp.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Workshop;
