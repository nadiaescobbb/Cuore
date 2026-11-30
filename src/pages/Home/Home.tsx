import { Link } from "react-router-dom";
import "./Home.css";

const WHATSAPP_URL = "https://wa.me/5492964557378";
const INSTAGRAM_URL =
  "https://www.instagram.com/joyeria.relojeria.cuore/";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Av.+Manuel+Belgrano+616%2C+R%C3%ADo+Grande%2C+Tierra+del+Fuego";

const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Av.%20Manuel%20Belgrano%20616%2C%20R%C3%ADo%20Grande%2C%20Tierra%20del%20Fuego&output=embed";

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

type Product = {
  name: string;
  category: string;
  image: string;
  alt: string;
  message: string;
  cta: string;
};

const products: Product[] = [
  {
    name: "Anillo en oro 18 kt",
    category: "Joyería · Oro 18 kt",
    image: "/anillo-oro18k.webp",
    alt: "Anillo de oro 18 kt con circonios",
    message:
      "Hola Cuore, quiero consultar por el anillo en oro 18 kt.",
    cta: "Consultar por este anillo",
  },
  {
    name: "Casio Edifice EFR-552D-1AV",
    category: "Casio · Edifice",
    image: "/casioedifice/casio-EFR-552D-1AV.webp",
    alt: "Reloj Casio Edifice EFR-552D-1AV de acero",
    message:
      "Hola Cuore, quiero consultar por el Casio Edifice EFR-552D-1AV.",
    cta: "Consultar por este reloj",
  },
  {
    name: "Casio G-Shock GA-200RG-1A",
    category: "Casio · G-Shock",
    image: "/gshock/GA-200RG-1A.webp",
    alt: "Reloj Casio G-Shock GA-200RG-1A",
    message:
      "Hola Cuore, quiero consultar por el Casio G-Shock GA-200RG-1A.",
    cta: "Consultar por este reloj",
  },
  {
    name: "Casio MTP-VT01L-7B2",
    category: "Casio · Clásicos",
    image: "/casioclasico/Mtp-vt01l-7B2.webp",
    alt: "Reloj Casio MTP-VT01L-7B2 con malla de cuero",
    message:
      "Hola Cuore, quiero consultar por el Casio MTP-VT01L-7B2.",
    cta: "Consultar por este reloj",
  },
];

function Home() {
  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero__image">
          <img
            src="/hero.webp"
            alt="Frente del local de Cuore en Av. Belgrano 616, Río Grande"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="home-container">
          <div className="home-hero__content">
            <h1>
              Más de 40 años acompañando historias en Río Grande.
            </h1>

            <div className="home-hero__description">
              <p>
                Fabricamos alianzas en nuestro taller y trabajamos con
                joyas y relojes. Estamos en Av. Manuel Belgrano 616.
              </p>

              <Link to="/joyeria" className="home-button">
                Explorar joyería
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-benefits"
        aria-label="Información de Cuore"
      >
        <div className="home-benefits__inner home-container">
          <p>Envíos en Tierra del Fuego / 3 y 6 cuotas sin interés</p>
        </div>
      </section>

      <section
        className="home-categories"
        aria-label="Explorá nuestras categorías"
      >
        <div className="home-category-grid">
          <Link to="/joyeria" className="home-category-card">
            <img
              src="/joyeria-portada.jpg"
              alt="Selección de joyas de Cuore"
              loading="lazy"
              decoding="async"
            />

            <span
              className="home-category-card__overlay"
              aria-hidden="true"
            />

            <span className="home-category-card__content">
              <span className="home-category-card__title">
                Joyería
              </span>

              <span className="home-category-card__bottom">
                <span className="home-category-card__description">
                  Alianzas y joyas para momentos importantes.
                  Fabricamos nuestras alianzas en Río Grande, en plata
                  925, plata con oro y oro 18 kt.
                </span>

                <span className="home-category-card__link">
                  Explorar joyería
                </span>
              </span>
            </span>
          </Link>

          <Link to="/relojeria" className="home-category-card">
            <img
              src="/relojes-portada.png"
              alt="Selección de relojes de Cuore"
              loading="lazy"
              decoding="async"
            />

            <span
              className="home-category-card__overlay"
              aria-hidden="true"
            />

            <span className="home-category-card__content">
              <span className="home-category-card__title">
                Relojería
              </span>

              <span className="home-category-card__bottom">
                <span className="home-category-card__description">
                  Trabajamos con 32 marcas de relojes para distintos
                  estilos y preferencias. Todos nuestros relojes cuentan
                  con dos años de garantía.
                </span>

                <span className="home-category-card__link">
                  Explorar relojería
                </span>
              </span>
            </span>
          </Link>
        </div>
      </section>

      <section
        className="home-christmas-section"
        aria-labelledby="home-navidad-title"
      >
        <div className="home-christmas">
          <div className="home-christmas__content">
            <h2 id="home-navidad-title">
              Navidad en Cuore
            </h2>

            <p>
              Un regalo para recordar. Encontrá joyas y relojes para
              regalar esta Navidad. Comprá en 3 y 6 cuotas sin interés y
              recibí tu compra en cualquier punto de Tierra del Fuego.
            </p>

            <Link to="/navidad" className="home-button">
              Ver selección de Navidad
            </Link>
          </div>

          <div className="home-christmas__image">
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet="/portada-navidad-mob.webp"
              />

              <img
                src="/portada-navidad-des.webp"
                alt="Imagen de la campaña de Navidad de Cuore"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        </div>
      </section>

      <section
        className="home-products"
        aria-labelledby="home-piezas-title"
      >
        <div className="home-container">
          <div className="home-products__heading">
            <h2 id="home-piezas-title">
              Algunas de nuestras piezas
            </h2>

            <Link to="/joyeria" className="home-arrow-link">
              Ver catálogo de joyería
            </Link>
          </div>

          <div className="home-products__grid">
            {products.map((product) => (
              <article
                className="home-product"
                key={product.name}
              >
                <div className="home-product__image">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="home-product__info">
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                </div>

                <a
                  href={whatsappLink(product.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-product__action"
                >
                  {product.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-location" id="ubicacion">
        <div className="home-container">
          <div className="home-location__inner">
            <div className="home-location__content">
              <h2>Estamos en Río Grande</h2>

              <p className="home-location__lead">
                Estamos en Av. Manuel Belgrano 616, Río Grande. Podés
                visitarnos o escribirnos por WhatsApp para consultar por
                nuestros productos y servicios.
              </p>

              <div className="home-location__details">
                <div className="home-location__item">
                  <span>Dirección</span>
                  <p>
                    Av. Manuel Belgrano 616 — Río Grande,
                    Tierra del Fuego.
                  </p>
                </div>

                <div className="home-location__item">
                  <span>WhatsApp</span>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +54 9 2964 55-7378
                  </a>
                </div>

                <div className="home-location__item">
                  <span>Instagram</span>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @joyeria.relojeria.cuore
                  </a>
                </div>
              </div>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="home-button"
              >
                Cómo llegar
              </a>
            </div>

            <div className="home-location__map-wrap">
              <iframe
                className="home-location__map"
                src={MAP_EMBED_URL}
                title="Ubicación de Cuore en Av. Manuel Belgrano 616, Río Grande"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="home-workshop-section"
        aria-labelledby="home-taller-title"
      >
        <div className="home-container">
          <div className="home-workshop">
            <div className="home-workshop__image">
              <img
                src="/hero.webp"
                alt="Frente del local de Cuore en Río Grande"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="home-workshop__content">
              <h2 id="home-taller-title">
                Nuestro taller
              </h2>

              <p>
                Fabricación y reparación, en Río Grande. En nuestro
                taller propio fabricamos alianzas y realizamos
                reparaciones de joyas y relojes. Trabajamos cada pieza
                con atención y conocimiento del oficio.
              </p>

              <a
                href={whatsappLink(
                  "Hola Cuore, quiero consultar por una reparación."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="home-button"
              >
                Consultar por una reparación
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
