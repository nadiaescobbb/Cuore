
import "./Workshop.css";

const WHATSAPP_URL = "https://wa.me/5492964557378";

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

function Workshop() {
  return (
    <main className="workshop">
      <div className="workshop-container">
        <header className="workshop-header">
          <span className="workshop-eyebrow">
            CUORE · JOYERÍA Y RELOJERÍA
          </span>

          <h1 className="workshop-title">Taller propio</h1>

          <p className="workshop-intro">
            Contamos con taller propio en nuestro local de Río Grande para
            fabricar alianzas a medida y reparar o restaurar tus joyas y
            relojes.
          </p>
        </header>

        <section className="workshop-service">
          <div className="workshop-service__image">
            <img
              src="/alianza-portada.webp"
              alt="Alianzas realizadas en el taller de Cuore"
              loading="lazy"
            />
          </div>

          <div className="workshop-service__content">
            <span className="workshop-eyebrow">A MEDIDA</span>

            <h2>Fabricación de alianzas</h2>

            <p>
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
              Consultar por alianzas
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="workshop-service workshop-service--reverse">
          <div className="workshop-service__image">
            <img
              src="/destacados-relojeria.webp"
              alt="Servicio técnico de relojería"
              loading="lazy"
            />
          </div>

          <div className="workshop-service__content">
            <span className="workshop-eyebrow">JOYAS Y RELOJES</span>

            <h2>Reparación y servicio técnico</h2>

            <p>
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
              Consultar por reparación
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="workshop-location">
          <div className="workshop-location__image">
            <img
              src="/hero.webp"
              alt="Taller propio de Joyería y Relojería Cuore"
              loading="lazy"
            />
          </div>

          <div className="workshop-location__content">
            <span className="workshop-eyebrow">
              ESTAMOS EN RÍO GRANDE
            </span>

            <h2>Traenos tu pieza a Av. Belgrano 616</h2>

            <p>
              La revisamos juntos en el momento para decirte qué trabajo
              necesita, o escribinos antes por WhatsApp.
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
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Workshop;
