import "./GoldPurchase.css";

const WHATSAPP_URL =
  "https://wa.me/5492964557378?text=Hola%20Cuore%2C%20quiero%20consultar%20por%20la%20compra%20de%20oro.";

function Gold() {
  return (
    <main className="gold">
      <div className="gold-container">
        <section className="gold-intro">
          <span className="gold-eyebrow">
            JOYERÍA Y RELOJERÍA CUORE
          </span>

          <h1 className="gold-title">Compramos oro</h1>

          <p className="gold-description">
            Atención y tasación presencial en nuestro local de
            Av. Belgrano 616.
          </p>

          <a
            className="gold-link"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="gold-contact" aria-label="Información de contacto">
          <div className="gold-contact__item">
            <span className="gold-contact__label">Dirección</span>

            <p>
              Av. Manuel Belgrano 616,
              <br />
              Río Grande, Tierra del Fuego
            </p>
          </div>

          <div className="gold-contact__item">
            <span className="gold-contact__label">WhatsApp</span>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              +54 9 2964 55-7378
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Gold;