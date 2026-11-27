import { Link } from "react-router-dom";
import "./Home.css";

const WHATSAPP_URL = "https://wa.me/5492964557378";
const INSTAGRAM_URL = "https://www.instagram.com/joyeria.relojeria.cuore/";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Av.+Manuel+Belgrano+616%2C+R%C3%ADo+Grande%2C+Tierra+del+Fuego";

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

type Product = {
  name: string;
  category: string;
  description?: string;
  image: string;
  alt: string;
  message: string;
  cta: string;
};

const products: Product[] = [
  {
    name: "Alianzas",
    category: "Joyería · Plata 925 y oro 18 kt",
    description: "Las fabricamos en nuestro taller.",
    // TODO: reemplazar por una foto real de alianzas (hoy es el Anillo Eterna).
    image: "/AnilloEterna-Plata925yCirconios.jpg",
    alt: "Anillo de plata 925 con circonios",
    message: "Hola Cuore, quiero consultar por alianzas.",
    cta: "Consultar por alianzas",
  },
  {
    name: "Reloj cronógrafo",
    category: "Relojería",
    image: "/casioedifice/casio-EF-328D-1A.webp",
    alt: "Reloj Casio Edifice cronógrafo de acero",
    message: "Hola Cuore, quiero consultar por este reloj cronógrafo.",
    cta: "Consultar por este reloj",
  },
  {
    name: "Pulsera facetada",
    category: "Joyería · Plata 925",
    image: "/pulceras-portada.webp",
    alt: "Pulsera facetada de plata 925",
    message: "Hola Cuore, quiero consultar por esta pulsera facetada.",
    cta: "Consultar por esta pulsera",
  },
  {
    name: "Reloj clásico acero",
    category: "Relojería",
    image: "/casioclasico/MTP-1336D-1A.webp",
    alt: "Reloj clásico Casio de acero",
    message: "Hola Cuore, quiero consultar por este reloj clásico de acero.",
    cta: "Consultar por este reloj",
  },
];

function Home() {
  return (
    <div className="home">
      {/* Hero */}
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
              Más de 40 años de trayectoria: en{"\u00A0"}este amado{"\u00A0"}rubro
            </h1>

            <div className="home-hero__description">
              <p>
                Fabricamos alianzas, reparamos joyas y relojes en nuestro
                taller. Av. Belgrano 616.
              </p>

              <Link to="/joyeria" className="home-button">
                Ver alianzas y joyas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Datos */}
      <section className="home-benefits" aria-label="Información de Cuore">
        <div className="home-benefits__inner home-container">
          <p>Envíos dentro de Tierra del Fuego</p>
          <p>3 y 6 cuotas sin interés</p>
          <Link to="/compramos-oro">Compramos oro</Link>
        </div>
      </section>

      {/* Categorías */}
      <section className="home-categories">
        <div className="home-container">
          <div className="home-category-grid">
            <article className="home-category">
              {/* El enlace de la imagen duplica el de "Ver": se oculta a lectores de pantalla y al teclado */}
              <Link
                to="/joyeria"
                className="home-category__image"
                aria-hidden="true"
                tabIndex={-1}
              >
                <img
                  src="/joyeria-portada.jpg"
                  alt="Selección de joyas de Cuore"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              <div className="home-category__heading">
                <h2>Joyería</h2>
                <Link to="/joyeria" className="home-arrow-link">
                  Ver →
                </Link>
              </div>

              <p>
                Piezas en plata 925 y oro 18 kt: alianzas, anillos, collares,
                pulseras y aros.
              </p>
            </article>

            <article className="home-category">
              <Link
                to="/relojeria"
                className="home-category__image"
                aria-hidden="true"
                tabIndex={-1}
              >
                <img
                  src="/relojes-portada.png"
                  alt="Selección de relojes de Cuore"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              <div className="home-category__heading">
                <h2>Relojería</h2>
                <Link to="/relojeria" className="home-arrow-link">
                  Ver →
                </Link>
              </div>

              <p>
                Relojes clásicos y deportivos para uso diario o regalo, con
                servicio técnico propio.
              </p>
            </article>
          </div>

          {/* Accesos secundarios */}
          <div className="home-secondary-links">
            <article className="home-secondary-link">
              <Link to="/taller">
                <span>Taller propio</span>
                <span aria-hidden="true">→</span>
              </Link>
              <p>Fabricación de alianzas y reparación de joyas y relojes.</p>
            </article>

            <article className="home-secondary-link">
              <Link to="/compramos-oro">
                <span>Compramos oro</span>
                <span aria-hidden="true">→</span>
              </Link>
              <p>
                Atención y tasación presencial en nuestro local de Av. Belgrano
                616.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Navidad (campaña temporal: se activa y desactiva desde un solo lugar) */}
      <section className="home-container" aria-labelledby="home-navidad-title">
        <div className="home-christmas">
          <div className="home-christmas__image">
            <img
              src="/navidad-portada.jpg"
              alt="Papá Noel, imagen de la campaña de Navidad de Cuore"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="home-christmas__content">
            <h2 id="home-navidad-title">Navidad en Cuore</h2>
            <p>
              Joyas y relojes para regalar. Podés pagarlos en 3 y 6 cuotas sin
              interés y los enviamos dentro de Tierra del Fuego.
            </p>
            <Link to="/navidad" className="home-button">
              Ver selección de Navidad
            </Link>
          </div>
        </div>
      </section>

      {/* Algunas de nuestras piezas */}
      <section className="home-products" aria-labelledby="home-piezas-title">
        <div className="home-container">
          <div className="home-products__heading">
            <h2 id="home-piezas-title">Algunas de nuestras piezas</h2>
            <Link to="/joyeria" className="home-arrow-link">
              Ver todo el catálogo →
            </Link>
          </div>

          <div className="home-products__grid">
            {products.map((product) => (
              <article className="home-product" key={product.name}>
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
                  {product.description && <p>{product.description}</p>}
                </div>

                <a
                  href={whatsappLink(product.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-product__action"
                >
                  {product.cta} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dónde estamos */}
      <section className="home-location" id="ubicacion">
        <div className="home-container">
          <div className="home-location__inner">
            <div className="home-location__intro">
              <h2>Dónde estamos</h2>
              <p>
                Atendemos en el local de Av. Manuel Belgrano 616, en Río
                Grande, y por WhatsApp. Si necesitás una reparación o querés
                encargar una alianza, escribinos o pasá por el taller.
              </p>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="home-arrow-link"
              >
                Cómo llegar →
              </a>
            </div>

            <div className="home-location__details">
              <div>
                <span>Dirección</span>
                <p>Av. Manuel Belgrano 616, Río Grande</p>
              </div>

              <div>
                <span>WhatsApp</span>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  +54 9 2964 55-7378
                </a>
              </div>

              <div>
                <span>Instagram</span>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  @joyeria.relojeria.cuore
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Taller propio */}
      <section className="home-container" aria-labelledby="home-taller-title">
        <div className="home-workshop">
          <div className="home-workshop__image">
            {/* TODO: reemplazar por una foto real del taller; hoy repite la fachada del hero. */}
            <img
              src="/hero.webp"
              alt="Frente del local de Cuore"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="home-workshop__content">
            <h2 id="home-taller-title">Nuestro taller propio</h2>
            <ul>
              <li>Fabricación de alianzas en plata 925 y oro 18 kt.</li>
              <li>Reparación de joyas.</li>
              <li>Reparación de relojes.</li>
            </ul>

            <Link to="/taller" className="home-button">
              Ver el taller
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;