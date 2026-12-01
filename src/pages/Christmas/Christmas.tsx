import "./Christmas.css";

const WHATSAPP_NUMBER = "5492964557378";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const productMessage = (name: string) =>
  `Hola Cuore, quiero consultar por ${name} para Navidad.`;

type Product = {
  name: string;
  category: string;
  image: string;
  alt: string;
  /** Punto focal del recorte, para que cada pieza quede legible en la grilla. */
  position: string;
};

const products: Product[] = [
  {
    name: "Gargantilla Plata 925",
    category: "Collares · Plata 925",
    image: "/gargantilla-plata925.jpg",
    alt: "Gargantilla de plata 925 usada sobre piel",
    position: "50% 42%",
  },
  {
    name: "Pulsera de eslabones",
    category: "Pulseras · Plata 925",
    image: "/pulceras-portada.webp",
    alt: "Pulsera de eslabones de plata 925 en muñeca",
    position: "50% 55%",
  },
  {
    name: "Aros argolla clásicos",
    category: "Aros · Plata 925",
    image: "/aros-portada.jpg",
    alt: "Aros argolla clásicos de plata 925 sobre seda",
    position: "50% 50%",
  },
  {
    name: "Medalla San Benito",
    category: "Collares · Plata 925",
    image: "/medalla-san-benito.jpg",
    alt: "Medalla San Benito de plata 925 con cadena",
    position: "50% 45%",
  },
  {
    name: "Anillo Eterna",
    category: "Anillos · Plata 925 y circonios",
    image: "/AnilloEterna-Plata925yCirconios.jpg",
    alt: "Anillo Eterna de plata 925 con circonios en mano",
    position: "50% 42%",
  },
  {
    name: "Anillo Alis - Oro 18K",
    category: "Anillos · Oro 18 kt",
    image: "/anillo-oro18k.webp",
    alt: "Anillo Alis de oro 18 kt",
    position: "50% 50%",
  },
  {
    name: "Casio Edifice EFR-552D-1AV",
    category: "Casio · Línea Edifice",
    image: "/casioedifice/casio-EFR-552D-1AV.webp",
    alt: "Reloj Casio Edifice EFR-552D-1AV",
    position: "50% 50%",
  },
  {
    name: "Casio MTP-V002SG-9A",
    category: "Casio · Analógico",
    image: "/casioclasico/MTP-V002SG-9A.webp",
    alt: "Reloj Casio MTP-V002SG-9A",
    position: "50% 50%",
  },
];

const featured = {
  name: "Casio Edifice",
  model: "EFR-552D",
  description:
    "Cronógrafo de acero inoxidable. Una opción para quienes buscan un reloj de diseño deportivo y presencia clásica.",
  image: "/casioedifice/casio-EFR-552D-1AV.webp",
  alt: "Reloj Casio Edifice EFR-552D-1AV de acero con cronógrafo",
  message:
    "Hola Cuore, quiero consultar por el Casio Edifice EFR-552D-1AV para Navidad.",
};

function Christmas() {
  return (
    <main className="christmas">
      <section className="christmas-hero" aria-labelledby="christmas-title">
        <div className="christmas-hero__media">
          <img
            src="/navidad-campana.jpg"
            alt="Lazo de raso rojo con aros de perla dorados sobre una superficie de yeso marfil"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="christmas-container christmas-hero__foot">
          <h1 id="christmas-title">
            Esta Navidad,
            <br />
            elegí Cuore.
          </h1>

          <div className="christmas-hero__aside">
            <p>
              Encontrá ese regalo especial para alguien importante o elegí
              algo para vos. Te ayudamos a encontrar una pieza para
              compartir, regalar y recordar.
            </p>

            <a className="christmas-button" href="#grilla">
              Ver regalos
            </a>
          </div>
        </div>
      </section>

      <section className="christmas-benefits" aria-label="Beneficios de compra">
        <div className="christmas-container christmas-benefits__inner">
          <span>Envíos dentro de Tierra del Fuego</span>

          <span
            className="christmas-benefits__divider"
            aria-hidden="true"
          />

          <span>3 y 6 cuotas sin interés</span>
        </div>
      </section>

      <section
        className="christmas-featured"
        aria-labelledby="christmas-featured-title"
      >
        <div className="christmas-featured__media">
          <img
            src={featured.image}
            alt={featured.alt}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="christmas-featured__info">
          <h2 id="christmas-featured-title">
            {featured.name}{" "}
            <span className="christmas-featured__model">{featured.model}</span>
          </h2>

          <p>{featured.description}</p>

          <a
            className="christmas-button"
            href={whatsappLink(featured.message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por esta pieza
          </a>
        </div>
      </section>

      <section
        className="christmas-container christmas-catalog"
        id="grilla"
        aria-labelledby="christmas-catalog-title"
      >
        <h2 id="christmas-catalog-title">Encontrá tu próximo regalo</h2>

        <div className="christmas-catalog__grid">
          {products.map((product) => (
            <a
              key={product.name}
              className="christmas-product"
              href={whatsappLink(productMessage(product.name))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="christmas-product__media">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: product.position }}
                />
              </span>

              <span className="christmas-product__info">
                <span className="christmas-product__name">
                  {product.name}
                </span>
                <span className="christmas-product__category">
                  {product.category}
                </span>
              </span>

              <span className="christmas-sr-only">
                Consultar por WhatsApp
              </span>
            </a>
          ))}
        </div>
      </section>

      <section
        className="christmas-contact"
        aria-labelledby="christmas-contact-title"
      >
        <div className="christmas-contact__media">
          <img
            src="/hero.webp"
            alt="Frente del local de Cuore en Av. Manuel Belgrano 616, Río Grande"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="christmas-container christmas-contact__body">
          <h2 id="christmas-contact-title">
            ¿Buscás otro modelo o talle?
          </h2>

          <div className="christmas-contact__aside">
            <p>
              Escribinos por WhatsApp y te mostramos lo que tenemos
              disponible en la joyería para que elijas sin vueltas.
            </p>

            <a
              className="christmas-button"
              href={whatsappLink(
                "Hola Cuore, estoy buscando otro modelo o talle para Navidad.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Christmas;
