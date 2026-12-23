
import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import "./Joyeria.css";

type JewelryCategory =
  | "todas"
  | "alianzas"
  | "anillos"
  | "collares"
  | "pulseras"
  | "aros";

type ProductCategory = Exclude<JewelryCategory, "todas">;

interface JewelryProduct {
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  image: string;
  alt: string;
  /** Punto focal del recorte, para que cada pieza quede legible en la grilla. */
  position: string;
  /** Punto focal cuando la pieza ocupa el lugar ancho de la fila destacada. */
  featuredPosition?: string;
  message: string;
}

const WHATSAPP_URL = "https://wa.me/5492964557378";

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

const ALLIANCE_MESSAGE = "Hola Cuore, quiero consultar por alianzas.";

const GENERAL_MESSAGE =
  "Hola Cuore, quiero consultar por una pieza de joyería.";

const ENGAGEMENT_MESSAGE =
  "Hola Cuore, quiero consultar por anillos de compromiso.";

const filters: { label: string; value: JewelryCategory }[] = [
  { label: "Todas", value: "todas" },
  { label: "Alianzas", value: "alianzas" },
  { label: "Anillos", value: "anillos" },
  { label: "Collares", value: "collares" },
  { label: "Pulseras", value: "pulseras" },
  { label: "Aros", value: "aros" },
];

/**
 * Orden de la página: de dorado a plateado, con las piezas que combinan los dos
 * en el medio, y sin dos estuches seguidos.
 */
const products: JewelryProduct[] = [
  {
    name: "Anillo Amore",
    category: "anillos",
    categoryLabel: "",
    image: "/optimized/products/anillo-gota-rosa-estuche.webp",
    alt: "Anillo dorado con una piedra rosa en forma de gota, en su estuche",
    position: "50% 42%",
    featuredPosition: "50% 32%",
    message: "Hola Cuore, quiero consultar por el anillo Amore (el de piedra rosa).",
  },
  {
    name: "Pulsera Cuore",
    category: "pulseras",
    categoryLabel: "Oro 18 kt",
    image: "/optimized/products/pulsera-corazon-reloj.webp",
    alt: "Pulsera de oro 18 kt con un corazón, junto a un reloj Casio",
    position: "50% 40%",
    message: "Hola Cuore, quiero consultar por la pulsera Cuore (la del corazón).",
  },
  {
    name: "Cadena Trinity",
    category: "collares",
    categoryLabel: "Combinación de los tres tipos de oro",
    image: "/optimized/products/cadena-dije-cuatro-piedras.webp",
    alt: "Cadena con un dije de cuatro piedras de colores, puesta en el cuello",
    position: "50% 88%",
    message: "Hola Cuore, quiero consultar por la cadena Trinity (la del dije de cuatro piedras).",
  },
  {
    name: "Cadena Notte",
    category: "collares",
    categoryLabel: "",
    image: "/optimized/products/cadena-dije-azul.webp",
    alt: "Cadena dorada con un dije de piedra azul, puesta en el cuello",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por la cadena Notte (la del dije azul).",
  },
  {
    name: "Cintillo de oro",
    category: "anillos",
    categoryLabel: "Oro amarillo 18 kt con piedras cubic. Número\u00a018. Con certificado de autenticidad.",
    image: "/optimized/products/cintillo-oro-estuche.webp",
    alt: "Cintillo de oro amarillo 18 kt con cinco piedras cubic, en su estuche",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el cintillo de oro 18 kt.",
  },
  {
    name: "Anillo Alis",
    category: "anillos",
    categoryLabel: "Oro 18 kt",
    image: "/optimized/products/anillo-alis-catalogo.webp",
    alt: "Anillo Alis de oro 18 kt",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el Anillo Alis.",
  },
  {
    name: "Alianzas triple oro",
    category: "alianzas",
    categoryLabel: "Oro 18 kt rojo, amarillo y blanco, facetado. El\u00a0par pesa 8\u00a0gramos.",
    image: "/optimized/products/alianzas-triple-oro.webp",
    alt: "Par de alianzas facetadas en oro 18 kt rojo, amarillo y blanco, en su estuche",
    position: "50% 48%",
    message: "Hola Cuore, quiero consultar por las alianzas triple oro.",
  },
  {
    name: "Dijes Colori",
    category: "collares",
    categoryLabel: "",
    image: "/optimized/products/dijes-de-color.webp",
    alt: "Cuatro dijes dorados con piedra azul, roja, rosa y transparente",
    position: "50% 55%",
    message: "Hola Cuore, quiero consultar por los dijes Colori (los de piedra de color).",
  },
  {
    name: "Pulseras Duetto",
    category: "pulseras",
    categoryLabel: "",
    image: "/optimized/products/pulseras-doradas-reloj.webp",
    alt: "Pulsera dorada lisa y pulsera dorada con piedras, junto a un reloj Casio",
    position: "50% 40%",
    message: "Hola Cuore, quiero consultar por las pulseras Duetto (las dos doradas).",
  },
  {
    name: "Anillo sello",
    category: "anillos",
    categoryLabel: "Plata con aplique en oro",
    image: "/optimized/products/anillo-sello-catalogo.webp",
    alt: "Anillo sello de plata con aplique en oro",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el anillo sello.",
  },
  {
    name: "Cadena Luce",
    category: "collares",
    categoryLabel: "",
    image: "/optimized/products/cadena-punto-de-luz.webp",
    alt: "Cadena dorada fina con una piedra pequeña, puesta en el cuello",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por la cadena Luce (la de una piedra).",
  },
  {
    name: "Alianzas de plata y oro",
    category: "alianzas",
    categoryLabel: "Plata con oro 18 kt",
    image: "/optimized/products/alianzas-plata-oro.webp",
    alt: "Par de alianzas de plata con oro 18 kt, en su estuche",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por las alianzas de plata y oro 18 kt.",
  },
  {
    name: "Cadena Serafina",
    category: "collares",
    categoryLabel: "Plata 925",
    image: "/optimized/products/cadena-serafina-tono.webp",
    alt: "Cadena Serafina de plata 925",
    position: "50% 54%",
    message: "Hola Cuore, quiero consultar por la Cadena Serafina.",
  },
  {
    name: "Anillo de promesa",
    category: "anillos",
    categoryLabel: "Plata 925",
    image: "/optimized/products/anillo-promesa-estuche.webp",
    alt: "Anillo de promesa de plata 925 en su estuche",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el anillo de promesa.",
  },
  {
    name: "Aros Stella",
    category: "aros",
    categoryLabel: "",
    image: "/optimized/products/aros-estrella-de-mar.webp",
    alt: "Aro plateado con una estrella de mar, puesto en la oreja",
    position: "50% 48%",
    message: "Hola Cuore, quiero consultar por los aros Stella (los de estrella de mar).",
  },
  {
    name: "Cintillo cubic",
    category: "anillos",
    categoryLabel: "Plata 925",
    image: "/optimized/products/cintillo-cubic.webp",
    alt: "Cintillo de plata 925 con una piedra cubic, en su estuche",
    position: "50% 30%",
    message: "Hola Cuore, quiero consultar por el cintillo cubic de plata 925.",
  },
  {
    name: "Pulsera facetada",
    category: "pulseras",
    categoryLabel: "Plata 925",
    image: "/optimized/products/pulsera-eslabones-catalogo.webp",
    alt: "Pulsera facetada de plata 925",
    position: "50% 55%",
    message: "Hola Cuore, quiero consultar por la pulsera facetada.",
  },
  {
    name: "Medalla San Benito",
    category: "collares",
    categoryLabel: "Plata 925",
    image: "/optimized/products/medalla-san-benito-tono.webp",
    alt: "Medalla San Benito de plata 925",
    position: "50% 45%",
    message: "Hola Cuore, quiero consultar por la Medalla San Benito.",
  },
  {
    name: "Aros Luna",
    category: "aros",
    categoryLabel: "",
    image: "/optimized/products/aros-argolla-catalogo.webp",
    alt: "Aros argolla clásicos",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por los aros Luna (las argollas).",
  },
  {
    name: "Anillo Eterna",
    category: "anillos",
    categoryLabel: "Plata 925 con circonios, piedra central de 4\u00a0mm. Hecho\u00a0a\u00a0medida.",
    image: "/optimized/products/anillo-eterna-limpio.webp",
    alt: "Anillo Eterna de plata 925 con circonios",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el Anillo Eterna.",
  },
  {
    name: "Tiara con circonias",
    category: "anillos",
    categoryLabel: "Plata 925",
    image: "/optimized/products/anillo-tiara.webp",
    alt: "Anillo Tiara de plata 925 con circonias, en su estuche",
    position: "50% 30%",
    message: "Hola Cuore, quiero consultar por el anillo Tiara con circonias.",
  },
  {
    name: "Elegance con circonias",
    category: "anillos",
    categoryLabel: "Plata 925",
    image: "/optimized/products/anillo-elegance.webp",
    alt: "Anillo Elegance de plata 925 con circonias, en su estuche",
    position: "50% 25%",
    message: "Hola Cuore, quiero consultar por el anillo Elegance con circonias.",
  },
  {
    name: "Gargantilla facetada",
    category: "collares",
    categoryLabel: "Plata 925",
    image: "/optimized/products/gargantilla-tono.webp",
    alt: "Gargantilla facetada de plata 925",
    position: "50% 0%",
    message: "Hola Cuore, quiero consultar por la gargantilla facetada.",
  },
];

const FEATURED_COUNT = 3;

function ProductCard({
  product,
  featured = false,
}: {
  product: JewelryProduct;
  featured?: boolean;
}) {
  return (
    <a
      href={whatsappLink(product.message)}
      target="_blank"
      rel="noopener noreferrer"
      className="jewelry-product"
      aria-label={`Consultar por ${product.name} en WhatsApp`}
    >
      <img
        src={product.image}
        alt={product.alt}
        loading={featured ? "eager" : "lazy"}
        decoding="async"
        style={{
          objectPosition:
            (featured && product.featuredPosition) || product.position,
        }}
      />
      <span className="jewelry-product__name">{product.name}</span>
      {product.categoryLabel && (
        <span className="jewelry-product__metal">{product.categoryLabel}</span>
      )}
      <span className="jewelry-product__action">Consultar</span>
    </a>
  );
}

/** Columnas según cuántas piezas tenga la categoría, para no dejar huecos. */
function gridClass(count: number) {
  if (count === 1) return "jewelry-grid jewelry-grid--single";
  if (count === 4) return "jewelry-grid jewelry-grid--four";
  // Las últimas piezas van de a dos cuando no alcanzan para una fila de tres.
  if (count % 3 === 2) return "jewelry-grid jewelry-grid--last-two";
  if (count % 3 === 1) return "jewelry-grid jewelry-grid--last-four";
  return "jewelry-grid";
}

function JewelryCatalog() {
  // La portada enlaza a una categoría puntual: /joyeria?categoria=anillos
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<JewelryCategory>(
    () =>
      filters.find((filter) => filter.value === searchParams.get("categoria"))
        ?.value ?? "todas",
  );

  const showsAll = activeFilter === "todas";
  const showsRings = activeFilter === "anillos";
  const showsOnlyAlliances = activeFilter === "alianzas";
  const filteredProducts = products.filter(
    (product) => product.category === activeFilter,
  );

  return (
    <main className="jewelry-page">
      {/* PORTADA */}
      <div className="jewelry-container jewelry-cover">
        <picture>
          <source
            media="(max-width: 760px)"
            srcSet="/optimized/banners/joyeria-portada-celular.webp"
          />
          <img
            src="/optimized/banners/joyeria-anillos.webp"
            alt="Cuatro anillos plateados con piedras, sobre una cinta blanca"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      {/* APERTURA */}
      <section
        className="jewelry-container jewelry-intro"
        aria-labelledby="jewelry-title"
      >
        <h1 id="jewelry-title">Joyería</h1>

        <p>
          Anillos, collares, pulseras, aros y alianzas en oro 18&nbsp;kt, plata
          925 y plata con oro. Tocá la pieza que te guste: por WhatsApp te
          pasamos precio, cuotas y medidas.
        </p>
      </section>

      {/* PIEZAS */}
      <section className="jewelry-container" aria-label="Piezas de joyería">
        <div
          className="jewelry-filters"
          role="group"
          aria-label="Filtrar por categoría de joyería"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                className={`jewelry-filter ${
                  isActive ? "jewelry-filter--active" : ""
                }`}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div aria-live="polite">
          {showsAll && (
            <>
              <div className="jewelry-grid jewelry-grid--featured">
                {products.slice(0, FEATURED_COUNT).map((product) => (
                  <ProductCard key={product.name} product={product} featured />
                ))}
              </div>

              <div className={gridClass(products.length - FEATURED_COUNT)}>
                {products.slice(FEATURED_COUNT).map((product) => (
                  <ProductCard key={product.name} product={product} />
                ))}
              </div>
            </>
          )}

          {filteredProducts.length > 0 && (
            <div className={gridClass(filteredProducts.length)}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ALIANZAS */}
      {(showsAll || showsOnlyAlliances) && (
        <section
          className="jewelry-container jewelry-alliances"
          id="alianzas"
          aria-labelledby="alliances-title"
        >
          <img
            src="/optimized/products/alianzas-estuche-960.webp"
            srcSet="/optimized/products/alianzas-estuche-960.webp 960w, /optimized/products/alianzas-estuche.webp 1920w"
            sizes="(max-width: 760px) 150vw, 860px"
            alt="Par de alianzas en un estuche de Cuore"
            width={1920}
            height={1280}
            loading="lazy"
            decoding="async"
          />

          <div className="jewelry-alliances__copy">
            <h2 id="alliances-title">Alianzas hechas en nuestro taller</h2>

            <p>
              Las fabricamos en Río Grande, en plata 925, plata con oro u oro
              18&nbsp;kt, con más de 40 años en el oficio.
            </p>

            <a
              className="jewelry-button"
              href={whatsappLink(ALLIANCE_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por alianzas
            </a>
          </div>
        </section>
      )}

      {/* CIERRE */}
      <section
        className="jewelry-container jewelry-close"
        aria-labelledby="close-title"
      >
        <h2 id="close-title">
          {showsRings
            ? "¿Buscás un anillo de compromiso?"
            : "¿Buscás otra pieza?"}
        </h2>

        <div>
          <p>
            Contanos qué tenés en mente y te ayudamos a elegir. Hacemos envíos
            en Tierra del Fuego y tenés 3 y 6 cuotas sin interés.
          </p>

          <div className="jewelry-close__actions">
            <a
              className="jewelry-button jewelry-button--ghost"
              href={whatsappLink(
                showsRings ? ENGAGEMENT_MESSAGE : GENERAL_MESSAGE,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>

            <Link className="jewelry-link" to="/taller">
              Reparar una joya
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/** Cada visita arranca de cero: tocar "Joyería" en el menú muestra todo. */
export default function Joyeria() {
  const { key } = useLocation();

  return <JewelryCatalog key={key} />;
}
