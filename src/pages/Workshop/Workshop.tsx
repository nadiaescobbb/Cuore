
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
            src="/optimized/banners/destacados-relojeria.webp"
            alt="Servicio técnico de relojería y joyas en Cuore"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <div className="workshop-hero__content">
          <h1 className="workshop-title">Taller propio</h1>

          <p className="workshop-text">
            En nuestro local de Río Grande tenemos taller propio. Fabricamos
            alianzas y reparamos joyas y relojes.
          </p>

          <a
            className="workshop-button"
            href={whatsappLink(
              "Hola Cuore, quiero consultar por el taller.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </section>

      {/* Servicios */}
      <section
        className="workshop-services"
        aria-label="Servicios del taller"
      >
        <article className="workshop-service">
          <h2>Fabricación de alianzas</h2>

          <p className="workshop-text">
            Las fabricamos en el taller, en plata 925, plata con oro y oro
            18 kt.
          </p>

          <a
            className="workshop-link"
            href={whatsappLink(
              "Hola Cuore, quiero consultar por alianzas.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por alianzas
          </a>
        </article>

        <article className="workshop-service">
          <h2>Reparación de joyas y relojes</h2>

          <p className="workshop-text">
            Reparamos joyas y relojes en el taller del local.
          </p>

          <a
            className="workshop-link"
            href={whatsappLink(
              "Hola Cuore, quiero consultar por una reparación.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por una reparación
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
          <h2>Traenos tu pieza al local</h2>

          <p className="workshop-text">
            Estamos en Av. Manuel Belgrano 616, Río Grande. También podés
            escribirnos antes por WhatsApp.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Workshop;
