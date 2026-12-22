import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  christmasCategoryDefinitions,
  type ChristmasCategory,
} from "../Christmas/christmasInventory";
import {
  GENERAL_WHATSAPP_URL,
  MAPS_URL,
  STORE_ADDRESS,
  whatsappLink,
} from "../Christmas/christmasContact";
import "./Home.css";

const INSTAGRAM_URL = "https://www.instagram.com/cuorejoyeria_/";

// Navidad se muestra hasta el 31 de diciembre inclusive, hora argentina.
// Para la próxima temporada alcanza con cambiar esta fecha.
const CHRISTMAS_END = new Date("2027-01-01T00:00:00-03:00");

const homeChristmasCategories: ChristmasCategory[] = [
  "pesebres",
  "arboles",
  "papa-noel",
  "adornos",
];

const christmasCategories = christmasCategoryDefinitions.filter((category) =>
  homeChristmasCategories.includes(category.id),
);

const jewelryProducts = [
  {
    name: "Anillo Alis",
    detail: "Oro 18 kt",
    image: "/optimized/products/anillo-oro18k.webp",
    width: 640,
    height: 848,
    position: "50% 58%",
    alt: "Anillo Alis de oro 18 kt con circonios",
    message: "Hola Cuore, quiero consultar por el Anillo Alis.",
  },
  {
    name: "Anillo de promesa",
    detail: "Plata 925",
    image: "/optimized/products/anillo-promesa-portada.webp",
    width: 672,
    height: 864,
    position: "62% 54%",
    alt: "Anillo de promesa de plata 925",
    message: "Hola Cuore, quiero consultar por el Anillo de promesa de plata 925.",
  },
  {
    name: "Anillo Eterna",
    detail: "Plata 925 con circonios",
    image: "/optimized/products/anillo-eterna-portada.webp",
    width: 640,
    height: 848,
    position: "50% 42%",
    alt: "Anillo Eterna de plata 925 con circonios",
    message: "Hola Cuore, quiero consultar por el Anillo Eterna.",
  },
];

const watchProducts = [
  {
    name: "Casio Edifice",
    model: "EFR-552D-1AV",
    image: "/optimized/watches/casioedifice/casio-EFR-552D-1AV.webp",
  },
  {
    name: "Casio G-Shock",
    model: "GA-200RG-1A",
    image: "/optimized/watches/gshock/GA-200RG-1A.webp",
  },
  {
    name: "Casio Clásico",
    model: "MTP-V002SG-9A",
    image: "/optimized/watches/casioclasico/MTP-V002SG-9A.webp",
  },
  {
    name: "Casio Edifice",
    model: "EF-328D-1A",
    image: "/optimized/watches/casioedifice/casio-EF-328D-1A.webp",
  },
];

function Home() {
  const heroActions = useRef<HTMLDivElement>(null);

  // En celular, el botón flotante de WhatsApp aparece recién después de pasar
  // los botones de la portada, para no taparlos (ver WhatsAppButton.css).
  useLayoutEffect(() => {
    const actions = heroActions.current;
    if (!actions) return;

    const root = document.documentElement;
    const update = (bottom: number) =>
      root.classList.toggle("whatsapp-en-espera", bottom > 0);

    update(actions.getBoundingClientRect().bottom);

    const observer = new IntersectionObserver(([entry]) =>
      update(entry.boundingClientRect.bottom),
    );
    observer.observe(actions);

    return () => {
      observer.disconnect();
      root.classList.remove("whatsapp-en-espera");
    };
  }, []);

  const isChristmasSeason = new Date() < CHRISTMAS_END;

  return (
    <main className="hm">
      {/* HERO */}
      <section className="hm-hero" aria-labelledby="hm-title">
        <div className="hm-wrap hm-hero__content">
          <h1 id="hm-title">
            Más de 40 años en Río&nbsp;Grande.
            <br />
            Joyería y relojería.
          </h1>

          <div className="hm-hero__copy">
            <p>
              Joyas, relojes y taller propio, donde fabricamos alianzas y
              arreglamos joyas.
            </p>

            <div className="hm-actions hm-actions--pair" ref={heroActions}>
              <Link to="/joyeria" className="hm-btn">
                Ver joyería
              </Link>
              <Link to="/relojeria" className="hm-btn hm-btn--ghost">
                Ver relojería
              </Link>
            </div>
          </div>
        </div>

        <div className="hm-hero__media">
          <div className="hm-hero__frame">
            <img
              className="hm-hero__image"
              src="/hero-1200.webp"
              srcSet="/hero-640.webp 640w, /hero-1200.webp 1200w, /hero.webp 2400w"
              sizes="(max-width: 760px) 316vw, min(100vw - 48px, 1344px)"
              alt="Frente del local de Cuore, Joyería y Relojería, en Av. Manuel Belgrano 616, Río Grande"
              width={2400}
              height={960}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* INFORMACIÓN */}
      <section className="hm-info" aria-label="Por qué comprar en Cuore">
        <ul className="hm-wrap hm-info__wide">
          <li>Taller propio en el local</li>
          <li>3 y 6 cuotas sin interés</li>
          <li>Envíos en Tierra del Fuego</li>
          <li>Relojes con 2 años de garantía</li>
        </ul>

        <ul className="hm-info__compact">
          <li>
            <strong>Taller</strong> propio
          </li>
          <li>
            <strong>3 y 6 cuotas</strong> sin interés
          </li>
          <li>
            <strong>Envíos en</strong> la provincia
          </li>
          <li>
            <strong>2 años garantía</strong> en relojes
          </li>
        </ul>
      </section>

      {/* NAVIDAD: se oculta sola al terminar la temporada */}
      {isChristmasSeason && (
        <section aria-labelledby="hm-navidad">
          <div className="hm-christmas">
            <div className="hm-christmas__copy">
              <h2 id="hm-navidad" className="hm-h2 hm-h2--large">
                Renová la Navidad
              </h2>
              <p className="hm-christmas__date">Hasta el 31 de diciembre</p>
              <p className="hm-christmas__text">
                Cuore es la casa de Papá Noel. Más de 140 adornos, pesebres y
                árboles te esperan en el local.
              </p>

              <div className="hm-actions">
                <Link to="/navidad" className="hm-btn hm-btn--light">
                  Ver todo Navidad
                </Link>
                <a
                  className="hm-christmas__link"
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </div>

            <img
              className="hm-christmas__image"
              src="/portada-navidad-liviana.webp"
              alt="Papá Noel saludando frente a la vidriera de Cuore, con arbolitos y luces"
              width={916}
              height={1563}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="hm-wrap hm-christmas__categories">
            {christmasCategories.map((category) => (
              <Link
                key={category.id}
                to={`/navidad?categoria=${category.id}#productos`}
              >
                <img
                  src={category.thumbnail}
                  srcSet={`${category.thumbnail.replace("/navidad-cuore/", "/navidad-cuore/thumbs/")} 320w, ${category.thumbnail} 800w`}
                  sizes="190px"
                  alt=""
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
                <span className="hm-name">{category.label}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* JOYAS Y RELOJES */}
      <section
        className="hm-wrap hm-section"
        aria-labelledby="hm-piezas"
      >
        <div className="hm-products__heading">
          <h2 id="hm-piezas" className="hm-h2">
            Joyas y relojes para regalar
          </h2>
          <p>Tocá la que te guste: por WhatsApp te pasamos precio y cuotas.</p>
        </div>

        <div className="hm-jewelry">
          {jewelryProducts.map((product) => (
            <a
              key={product.name}
              href={whatsappLink(product.message)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar por ${product.name} en WhatsApp`}
            >
              <img
                src={product.image}
                alt={product.alt}
                width={product.width}
                height={product.height}
                style={{ objectPosition: product.position }}
                loading="lazy"
                decoding="async"
              />
              <span className="hm-name">{product.name}</span>
              <span className="hm-detail">{product.detail}</span>
            </a>
          ))}
        </div>

        <div className="hm-grid hm-watches">
          {watchProducts.map((product) => (
            <a
              key={product.model}
              href={whatsappLink(
                `Hola Cuore, quiero consultar por el reloj ${product.name} ${product.model}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar por ${product.name} ${product.model} en WhatsApp`}
            >
              <img
                src={product.image}
                alt={`Reloj ${product.name} ${product.model}`}
                width={704}
                height={880}
                loading="lazy"
                decoding="async"
              />
              <span className="hm-name">{product.name}</span>
              <span className="hm-detail">{product.model}</span>
            </a>
          ))}
        </div>

        <div className="hm-actions hm-actions--pair hm-products__more">
          <Link to="/joyeria" className="hm-btn hm-btn--ghost">
            <span>
              Ver <span className="hm-wide-only">toda la </span>joyería
            </span>
          </Link>
          <Link to="/relojeria" className="hm-btn hm-btn--ghost">
            <span>
              Ver <span className="hm-wide-only">toda la </span>relojería
            </span>
          </Link>
        </div>
      </section>

      {/* ALIANZAS */}
      <section className="hm-rings" aria-labelledby="hm-alianzas">
        <img
          src="/optimized/products/alianzas-portada-960.webp"
          srcSet="/optimized/products/alianzas-portada-960.webp 960w, /optimized/products/alianzas-portada.webp 1536w"
          sizes="(max-width: 760px) 150vw, 860px"
          alt="Par de alianzas en un estuche de Cuore"
          width={1536}
          height={1024}
          loading="lazy"
          decoding="async"
        />

        <div className="hm-rings__copy">
          <h2 id="hm-alianzas" className="hm-h2 hm-h2--large">
            Tu alianza, hecha en nuestro taller
          </h2>
          <p>
            En plata 925, plata con oro u oro 18 kt. La fabricamos en Río
            Grande, con más de 40 años en el oficio.
          </p>
          <a
            className="hm-btn"
            href={whatsappLink("Hola Cuore, quiero consultar por alianzas.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por alianzas
          </a>
        </div>
      </section>

      {/* OCASIONES */}
      <section className="hm-wrap hm-section" aria-labelledby="hm-ocasion">
        <h2 id="hm-ocasion" className="hm-h2">
          ¿Qué estás buscando?
        </h2>

        <div className="hm-grid hm-occasions">
          <a
            href={whatsappLink(
              "Hola Cuore, quiero consultar por anillos de compromiso.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/optimized/products/anillo-compromiso-portada.webp"
              alt="Anillo de compromiso dorado con piedra central, puesto en la mano"
              width={540}
              height={720}
              loading="lazy"
              decoding="async"
            />
            <span className="hm-name">Pedir la mano</span>
            <span className="hm-detail">Anillos de compromiso</span>
          </a>

          <Link to="/joyeria">
            <img
              src="/optimized/products/pulsera-flor-portada.webp"
              alt="Pulsera con una flor de piedras rosas, sobre la mano"
              width={522}
              height={696}
              loading="lazy"
              decoding="async"
            />
            <span className="hm-name">Hacer un regalo</span>
            <span className="hm-detail">Collares, pulseras y aros</span>
          </Link>

          <Link to="/relojeria">
            <img
              src="/optimized/products/relojes-portada.webp"
              alt="Reloj Casio en la muñeca"
              width={384}
              height={512}
              style={{ objectPosition: "70% 50%" }}
              loading="lazy"
              decoding="async"
            />
            <span className="hm-name">Elegir un reloj</span>
            <span className="hm-detail">Casio y otras marcas</span>
          </Link>

          <Link to="/taller">
            <img
              src="/optimized/products/cadena-serafina-catalogo.webp"
              alt="Cadena con dije, puesta en el cuello"
              width={800}
              height={1048}
              loading="lazy"
              decoding="async"
            />
            <span className="hm-name">Arreglar una joya</span>
            <span className="hm-detail">Taller y orfebre propios</span>
          </Link>
        </div>
      </section>

      {/* COMPRA DE ORO */}
      <section className="hm-gold" aria-labelledby="hm-oro">
        <div className="hm-wrap hm-gold__grid">
          <h2 id="hm-oro" className="hm-h2">
            Compramos tu oro
          </h2>
          <div>
            <p>
              Traé tu oro usado de 18 kt. Lo tasamos en el local, con vos
              presente, y te pagamos en el momento, en efectivo.
            </p>
            <a
              className="hm-btn"
              href={whatsappLink(
                "Hola Cuore, quiero consultar por la compra de oro.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por mi oro
            </a>
          </div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section
        id="ubicacion"
        className="hm-wrap hm-section hm-location"
        aria-labelledby="hm-ubi"
      >
        <div>
          <h2 id="hm-ubi" className="hm-h2">
            Vení a vernos al local
          </h2>
          <p className="hm-location__address">
            Av.&nbsp;Manuel&nbsp;Belgrano&nbsp;616, Río&nbsp;Grande
          </p>
          <p>
            Lunes a sábados
            <br />
            10:00 a 13:00 y 16:00 a 20:30&nbsp;hs
          </p>
          <p>
            WhatsApp{" "}
            <a
              href="https://wa.me/5492964557378"
              target="_blank"
              rel="noopener noreferrer"
            >
              +54 9 2964 55-7378
            </a>
            <br />
            Instagram{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @cuorejoyeria_
            </a>
          </p>
          <a
            className="hm-btn hm-btn--ghost"
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Cómo llegar
          </a>
        </div>

        <iframe
          className="hm-location__map"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Av.%20Manuel%20Belgrano%20616%2C%20R%C3%ADo%20Grande%2C%20Tierra%20del%20Fuego&output=embed"
          title={`Mapa interactivo: Cuore en ${STORE_ADDRESS}, Río Grande`}
        />
      </section>
    </main>
  );
}

export default Home;
