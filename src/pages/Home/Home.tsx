import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  MAPS_URL,
  STORE_ADDRESS,
  whatsappLink,
} from "../Christmas/christmasContact";
import "./Home.css";

const INSTAGRAM_URL = "https://www.instagram.com/cuorejoyeria_/";

const jewelryProducts = [
  {
    name: "Anillo Amore",
    detail: "Anillos",
    image: "/optimized/products/anillo-gota-rosa-estuche.webp",
    width: 900,
    height: 1125,
    position: "50% 32%",
    alt: "Anillo dorado con una piedra rosa en forma de gota, en su estuche",
    message: "Hola Cuore, quiero consultar por el anillo Amore (el de piedra rosa).",
  },
  {
    name: "Aros Stella",
    detail: "Aros",
    image: "/optimized/products/aros-estrella-de-mar.webp",
    width: 704,
    height: 880,
    position: "42% 50%",
    alt: "Aro plateado con una estrella de mar, puesto en la oreja",
    message: "Hola Cuore, quiero consultar por los aros Stella (los de estrella de mar).",
  },
  {
    name: "Cadena Trinity",
    detail: "Collares",
    image: "/optimized/products/cadena-dije-cuatro-piedras.webp",
    width: 704,
    height: 880,
    position: "50% 88%",
    alt: "Cadena con un dije de cuatro piedras de colores, puesta en el cuello",
    message:
      "Hola Cuore, quiero consultar por la cadena Trinity (la del dije de cuatro piedras).",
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

  return (
    <main className="hm">
      {/* HERO */}
      <section className="hm-hero" aria-labelledby="hm-title">
        <div className="hm-hero__media">
          <div className="hm-hero__frame">
            <img
              className="hm-hero__image"
              src="/hero-1200.webp"
              srcSet="/hero-640.webp 640w, /hero-1200.webp 1200w, /hero.webp 2400w"
              sizes="(max-width: 760px) 316vw, 100vw"
              alt="Frente del local de Cuore, Joyería y Relojería, en Av. Manuel Belgrano 616, Río Grande"
              width={2400}
              height={960}
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="hm-hero__content">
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
      </section>

      {/* INFORMACIÓN */}
      <section className="hm-info" aria-label="Por qué comprar en Cuore">
        <ul className="hm-info__wide">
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

      {/* OCASIONES */}
      <section className="hm-search" aria-labelledby="hm-ocasion">
        <h2 id="hm-ocasion" className="hm-h2">
          ¿Qué estás buscando?
        </h2>

        <div className="hm-occasions">
          <Link to="/joyeria?categoria=anillos">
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
          </Link>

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

      {/* JOYAS Y RELOJES */}
      <section className="hm-products" aria-labelledby="hm-piezas">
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

        <div className="hm-watches">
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
          src="/optimized/products/alianzas-estuche-960.webp"
          srcSet="/optimized/products/alianzas-estuche-960.webp 960w, /optimized/products/alianzas-estuche.webp 1920w"
          sizes="(max-width: 760px) 150vw, 75vw"
          alt="Par de alianzas en un estuche de Cuore"
          width={1920}
          height={1280}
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

      {/* COMPRA DE ORO */}
      <section className="hm-gold" aria-labelledby="hm-oro">
        <img
          src="/optimized/gold/cadenas.webp"
          alt="Cadena de oro sobre mármol"
          width={800}
          height={1000}
          loading="lazy"
          decoding="async"
        />

        <div className="hm-gold__copy">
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
        className="hm-location"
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
