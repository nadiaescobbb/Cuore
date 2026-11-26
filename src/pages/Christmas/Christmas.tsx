
import "./Christmas.css";

const WHATSAPP_NUMBER = "5492964557378";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const products = [
  {
    name: "Gargantilla Plata 925",
    category: "Collares · Plata 925",
    image: "/gargantilla-plata925.jpg",
  },
  {
    name: "Pulsera de eslabones",
    category: "Pulseras · Plata 925",
    image: "/pulceras-portada.webp",
  },
  {
    name: "Aros argolla clásicos",
    category: "Aros · Plata 925",
    image: "/aros-portada.jpg",
  },
  {
    name: "Medalla San Benito",
    category: "Collares · Plata 925",
    image: "/medallasanbenito-plata925.jpg",
  },
  {
    name: "Anillo Eterna",
    category: "Anillos · Plata 925 y circonios",
    image: "/AnilloEterna-Plata925yCirconios.jpg",
  },
  {
    name: "Anillo Alis - Oro 18K",
    category: "Anillos · Oro 18 kt",
    image: "/anillo-oro18k.webp",
  },
  {
    name: "Casio Edifice EFR-552D-1AV",
    category: "Casio · Línea Edifice",
    image: "/casioedifice/casio-EFR-552D-1AV.webp",
  },
  {
    name: "Casio MTP-V002SG-9A",
    category: "Casio · Analógico",
    image: "/casioclasico/MTP-V002SG-9A.webp",
  },
];

function Christmas() {
  return (
    <main className="christmas">
      <section className="christmas-intro">
        <div className="christmas-intro__content">
          <h1>Navidad en Cuore</h1>
          <p>Joyas y relojes para regalar.</p>
        </div>

        <a className="christmas-intro__link" href="#grilla">
          <span>Ver todas las piezas</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section
        className="christmas-benefits"
        aria-label="Beneficios de compra"
      >
        <div className="christmas-benefits__inner">
          <span>3 y 6 cuotas sin interés</span>
          <span>Envíos dentro de Tierra del Fuego</span>
          <span>Retiro en Av. Belgrano 616</span>
        </div>
      </section>

      <div className="christmas-content">
        <section className="christmas-featured">
          <div className="christmas-featured__image">
            <img
              src="/casioedifice/casio-EFR-552D-1AV.webp"
              alt="Reloj Casio Edifice EFR-552D-1AV"
            />
          </div>

          <div className="christmas-featured__info">
            <span className="christmas-eyebrow">
              Destacado para regalar
            </span>

            <h2>Casio Edifice EFR-552D</h2>

            <p>
              Cronógrafo de acero inoxidable. Disponible en el local
              en 3 y 6 cuotas sin interés.
            </p>

            <a
              className="christmas-button"
              href={whatsappLink(
                "Hola Cuore, quiero consultar por el Casio Edifice EFR-552D-1AV para Navidad.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por esta pieza
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="christmas-products" id="grilla">
          <h2>Más piezas para regalar</h2>

          <div className="christmas-products__grid">
            {products.map((product) => (
              <a
                className="christmas-product"
                href={whatsappLink(
                  `Hola Cuore, quiero consultar por ${product.name} para Navidad.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                key={product.name}
              >
                <div className="christmas-product__image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                <div className="christmas-product__info">
                  <h3>{product.name}</h3>
                  <p>{product.category}</p>
                </div>

                <span className="christmas-product__action">
                  Consultar por esta pieza
                  <span aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="christmas-contact">
          <div className="christmas-contact__image">
            <img
              src="/navidad-portada.jpg"
              alt="Selección de regalos de Navidad en Cuore"
              loading="lazy"
            />
          </div>

          <div className="christmas-contact__info">
            <h2>¿Buscás otro modelo o talle?</h2>

            <p>
              Escribinos por WhatsApp y te mostramos lo que tenemos
              disponible hoy en la joyería para que elijas sin vueltas.
            </p>

            <a
              href={whatsappLink(
                "Hola Cuore, estoy buscando otro modelo o talle para Navidad.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="christmas-contact__link"
            >
              Consultar por WhatsApp
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Christmas;
