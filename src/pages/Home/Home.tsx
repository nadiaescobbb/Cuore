
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { productWhatsappLink } from "../Christmas/christmasContact";
import { christmasInventory } from "../Christmas/christmasInventory";
import "./Home.css";

const WHATSAPP_NUMBER = "5492964557378";

const christmasFeaturedProductCodes = [
  "110-0100063",
  "160-4503737B",
  "170-2800185",
  "110-0100021",
  "200-6700153",
  "065-292099",
];

const homeChristmasProducts = christmasFeaturedProductCodes.flatMap((code) => {
  const product = christmasInventory.find((item) => item.code === code);
  return product ? [product] : [];
});

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Av.+Manuel+Belgrano+616%2C+R%C3%ADo+Grande%2C+Tierra+del+Fuego";

const INSTAGRAM_URL = "https://www.instagram.com/joyeria.relojeria.cuore/";

const jewelryProducts = [
  {
    name: "Anillo Alis",
    category: "Oro 18 kt",
    image: "/optimized/products/anillo-oro18k.webp",
    width: 640,
    height: 848,
    alt: "Anillo de oro 18 kt con circonios",
    message: "Hola Cuore, quiero consultar por el Anillo Alis.",
  },
  {
    name: "Cadena Serafina",
    category: "Plata 925",
    image: "/optimized/products/joyeria-portada-480.webp",
    width: 480,
    height: 629,
    alt: "Cadena Serafina de plata 925",
    message: "Hola Cuore, quiero consultar por la Cadena Serafina.",
  },
  {
    name: "Aros argolla clásicos",
    category: "Plata 925",
    image: "/optimized/products/aros-portada-480.webp",
    width: 480,
    height: 600,
    alt: "Aros argolla clásicos de plata 925",
    message: "Hola Cuore, quiero consultar por los aros argolla clásicos.",
  },
  {
    name: "Anillo Eterna",
    category: "Plata 925 con circonios",
    image: "/optimized/products/AnilloEterna-Plata925yCirconios.webp",
    width: 800,
    height: 1060,
    alt: "Anillo Eterna de plata 925 con circonios",
    message: "Hola Cuore, quiero consultar por el Anillo Eterna.",
  },
];

const watchProducts = [
  {
    name: "Casio Edifice EFR-552D-1AV",
    category: "Edifice",
    image: "/optimized/watches/casioedifice/casio-EFR-552D-1AV.webp",
    alt: "Reloj Casio Edifice EFR-552D-1AV",
    message: "Hola Cuore, quiero consultar por el reloj Casio Edifice EFR-552D-1AV.",
  },
  {
    name: "Casio G-Shock GA-200RG-1A",
    category: "G-Shock",
    image: "/optimized/watches/gshock/GA-200RG-1A.webp",
    alt: "Reloj Casio G-Shock GA-200RG-1A",
    message: "Hola Cuore, quiero consultar por el reloj Casio G-Shock GA-200RG-1A.",
  },
  {
    name: "Casio MTP-V002SG-9A",
    category: "Clásicos",
    image: "/optimized/watches/casioclasico/MTP-V002SG-9A.webp",
    alt: "Reloj Casio MTP-V002SG-9A",
    message: "Hola Cuore, quiero consultar por el reloj Casio MTP-V002SG-9A.",
  },
  {
    name: "Casio Edifice EF-328D-1A",
    category: "Edifice",
    image: "/optimized/watches/casioedifice/casio-EF-328D-1A.webp",
    alt: "Reloj Casio Edifice EF-328D-1A",
    message: "Hola Cuore, quiero consultar por el reloj Casio Edifice EF-328D-1A.",
  },
];

function Home() {
  const christmasProductsRef = useRef<HTMLUListElement>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  const scrollChristmasProducts = (direction: -1 | 1) => {
    const products = christmasProductsRef.current;
    if (!products) return;

    products.scrollBy({
      left: direction * products.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <main className="hm">
      {/* HERO */}
      <section className="hm-hero" aria-labelledby="hm-title">
        <div className="hm-wrap hm-hero__heading">
          <h1 id="hm-title">
            Más de 40 años en Río Grande.{" "}
            <span className="hm-hero__trade">Joyería y relojería.</span>
          </h1>
        </div>

        <div className="hm-wrap hm-hero__image">
          <figure>
            <img
              src="/hero-1200.webp"
              srcSet="/hero-640.webp 640w, /hero-1200.webp 1200w, /hero.webp 2400w"
              sizes="(max-width: 700px) calc(100vw - 40px), min(100vw - 96px, 1280px)"
              alt="Frente del local de Cuore en Av. Manuel Belgrano 616, Río Grande"
              width={1200}
              height={480}
              fetchPriority="high"
            />
          </figure>
        </div>

        <div className="hm-wrap hm-hero__content">
          <p>
            Llevamos más de cuatro décadas en el oficio. Vendemos joyas y
            relojes, y en nuestro taller propio fabricamos alianzas y reparamos
            joyas y relojes.
          </p>

          <Link to="/joyeria" className="hm-btn">
            Ver joyería
          </Link>
        </div>
      </section>

      {/* INFORMACIÓN */}
      <section className="hm-info" aria-label="Información de Cuore">
        <div className="hm-wrap">
          <p>
            <span>Envíos en Tierra del Fuego</span>
            <span>3 y 6 cuotas sin interés</span>
          </p>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section
        className="hm-categories"
        aria-label="Explorá nuestras categorías"
      >
        <div className="hm-wrap hm-categories__grid">
          <article className="hm-category">
            <Link to="/joyeria" className="hm-category__main">
              <figure>
                <img
                  src="/optimized/products/joyeria-portada.webp"
                  srcSet="/optimized/products/joyeria-portada-480.webp 480w, /optimized/products/joyeria-portada.webp 800w"
                  sizes="(max-width: 700px) calc(100vw - 40px), 52vw"
                  alt="Cadena Serafina de plata 925"
                  width={800}
                  height={1048}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <h2 className="hm-h2">Joyería</h2>
            </Link>

            <p className="hm-p">
              Anillos, collares, pulseras y aros. Las alianzas las fabricamos en
              nuestro taller, en plata 925, plata con oro y oro 18 kt.
            </p>

            <Link to="/joyeria" className="hm-link">
              Ver joyería
            </Link>
          </article>

          <article className="hm-category hm-category--watches">
            <Link to="/relojeria" className="hm-category__main">
              <figure>
                <img
                  src="/optimized/products/relojes-portada.webp"
                  alt="Reloj Casio en muñeca"
                  width={384}
                  height={512}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <h2 className="hm-h2">Relojería</h2>
            </Link>

            <p className="hm-p">
              Trabajamos con 32 marcas de relojes. Todos nuestros relojes
              cuentan con dos años de garantía.
            </p>

            <Link to="/relojeria" className="hm-link">
              Ver relojería
            </Link>
          </article>
        </div>
      </section>

      {/* NAVIDAD */}
      <section className="hm-christmas" aria-labelledby="hm-navidad">
        <div className="hm-wrap">
          <div className="hm-christmas__heading">
            <h2 className="hm-h2" id="hm-navidad">
              Es hora de renovar el arbolito, luces y adornos
            </h2>
            <Link to="/navidad" className="hm-link">
              Ver Navidad
            </Link>
          </div>

          <div className="hm-christmas__layout">
            <Link
              to="/navidad"
              className="hm-christmas__promo"
              aria-label="Ver el catálogo de Navidad de Cuore"
            >
              <img
                src="/portada-navidad-600.webp"
                srcSet="/portada-navidad-320.webp 320w, /portada-navidad-600.webp 600w, /portada-navidad.webp 916w"
                sizes="(max-width: 700px) 34vw, 220px"
                alt="Renová la Navidad. Cuore, la casa de Papá Noel."
                width={916}
                height={1563}
                loading="lazy"
                decoding="async"
              />
            </Link>

            <div className="hm-christmas__carousel">
              <button
                type="button"
                className="hm-christmas__arrow"
                aria-label="Ver productos navideños anteriores"
                onClick={() => scrollChristmasProducts(-1)}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <ul className="hm-christmas__products" ref={christmasProductsRef}>
                {homeChristmasProducts.map((product) => (
                  <li className="hm-christmas-card" key={product.id}>
                    <a
                      className="hm-christmas-card__link"
                      href={productWhatsappLink(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Consultar por ${product.label} en WhatsApp`}
                    >
                      <span className="hm-christmas-card__image">
                        <img
                          src={product.image.replace(
                            "/navidad-cuore/",
                            "/navidad-cuore/thumbs/",
                          )}
                          srcSet={`${product.image.replace("/navidad-cuore/", "/navidad-cuore/thumbs/")} 320w, ${product.image} 800w`}
                          sizes="(max-width: 700px) 150px, 180px"
                          alt={product.alt}
                          width={320}
                          height={320}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="hm-christmas-card__info">
                        <span className="hm-christmas-card__code">
                          Cód. {product.code}
                        </span>
                        <span className="hm-christmas-card__name">
                          {product.label}
                        </span>
                        <span className="hm-christmas-card__action">
                          Consultar
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="hm-christmas__arrow"
                aria-label="Ver más productos navideños"
                onClick={() => scrollChristmasProducts(1)}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section className="hm-products" aria-labelledby="hm-piezas">
        <div className="hm-wrap">
          <div className="hm-products__heading">
            <h2 className="hm-h2" id="hm-piezas">
              Joyería y relojería destacada
            </h2>

            <Link
              to="/joyeria"
              className="hm-link"
              aria-label="Ver el catálogo de joyería"
            >
              Ver joyería
            </Link>
          </div>

          <div className="hm-jewelry-grid">
            {jewelryProducts.map((product) => (
              <a
                className="hm-jewelry-card"
                href={whatsappLink(product.message)}
                target="_blank"
                rel="noopener noreferrer"
                key={product.name}
                aria-label={`Consultar por ${product.name} en WhatsApp`}
              >
                <span className="hm-jewelry-card__image">
                  <img
                    src={product.image}
                    alt={product.alt}
                    width={product.width}
                    height={product.height}
                    loading="lazy"
                    decoding="async"
                  />
                </span>

                <span className="hm-jewelry-card__info">
                  {product.category && (
                    <span className="hm-meta">{product.category}</span>
                  )}
                  <span className="hm-jewelry-card__name">
                    {product.name}
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="hm-watches-panel">
            <div className="hm-watches-grid">
              {watchProducts.map((product) => (
                <a
                  className="hm-watch-card"
                  href={whatsappLink(product.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={product.name}
                  aria-label={`Consultar por ${product.name} en WhatsApp`}
                >
                  <span className="hm-watch-card__image">
                    <img
                      src={product.image}
                      alt={product.alt}
                      width={704}
                      height={880}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>

                  {product.category && (
                    <span className="hm-meta">{product.category}</span>
                  )}
                  <span className="hm-watch-card__name">
                    {product.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section className="hm-location" id="ubicacion" aria-labelledby="hm-ubi">
        <div className="hm-wrap hm-location__grid">
          <div className="hm-location__content">
            <h2 className="hm-h2" id="hm-ubi">
              Nuestra joyería en Río Grande
            </h2>

            <p className="hm-p">
              Te esperamos en el local. Las consultas sobre productos y
              disponibilidad también las atendemos por WhatsApp.
            </p>

            <div className="hm-contact">
              <div>
                <span className="hm-meta">Dirección</span>
                <span className="hm-contact__value">
                  Av. Manuel Belgrano 616, Río Grande, Tierra del Fuego
                </span>
              </div>

              <div>
                <span className="hm-meta">WhatsApp</span>
                <a
                  className="hm-contact__value"
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +54 9 2964 55-7378
                </a>
              </div>

              <div>
                <span className="hm-meta">Instagram</span>
                <a
                  className="hm-contact__value"
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @joyeria.relojeria.cuore
                </a>
              </div>
            </div>

            <a
              className="hm-btn hm-btn--ghost"
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Cómo llegar
            </a>
          </div>

          <div className="hm-location__map">
            {isMapLoaded ? (
              <iframe
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Av.%20Manuel%20Belgrano%20616%2C%20R%C3%ADo%20Grande%2C%20Tierra%20del%20Fuego&output=embed"
                title="Ubicación de Cuore en Av. Manuel Belgrano 616, Río Grande"
              />
            ) : (
              <div className="hm-location__map-facade">
                <MapPin size={28} aria-hidden="true" />
                <p>Av. Manuel Belgrano 616, Río Grande</p>
                <button
                  type="button"
                  className="hm-btn hm-btn--ghost"
                  onClick={() => setIsMapLoaded(true)}
                >
                  Cargar mapa interactivo
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TALLER */}
      <section className="hm-workshop" aria-labelledby="hm-taller">
        <div className="hm-wrap hm-workshop__grid">
          <div className="hm-workshop__content">
            <h2 className="hm-h2" id="hm-taller">
              Taller de joyería y relojería
            </h2>

            <p className="hm-p">
              Alianzas en plata 925, plata con oro y oro 18 kt, y reparación de
              joyas y relojes. Todo el trabajo se hace en el taller del local.
            </p>
          </div>

          <figure className="hm-workshop__image">
            <img
              src="/optimized/products/alianza-portada.webp"
              alt="Anillo de alianza en mano"
              width={800}
              height={1067}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
    </main>
  );
}

export default Home;
