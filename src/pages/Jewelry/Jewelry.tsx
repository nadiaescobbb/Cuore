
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

type ProductCategory = Exclude<JewelryCategory, "todas" | "alianzas">;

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

const products: JewelryProduct[] = [
  {
    name: "Cadena Serafina",
    category: "collares",
    categoryLabel: "Plata 925",
    image: "/optimized/products/cadena-serafina-catalogo.webp",
    alt: "Cadena Serafina de plata 925",
    position: "50% 54%",
    featuredPosition: "50% 84%",
    message: "Hola Cuore, quiero consultar por la Cadena Serafina.",
  },
  {
    name: "Pulsera de eslabones",
    category: "pulseras",
    categoryLabel: "",
    image: "/optimized/products/pulsera-eslabones-catalogo.webp",
    alt: "Pulsera de eslabones de plata",
    position: "50% 55%",
    message: "Hola Cuore, quiero consultar por la pulsera de eslabones.",
  },
  {
    name: "Aros argolla clásicos",
    category: "aros",
    categoryLabel: "",
    image: "/optimized/products/aros-argolla-catalogo.webp",
    alt: "Aros argolla clásicos",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por los aros argolla clásicos.",
  },
  {
    name: "Medalla San Benito",
    category: "collares",
    categoryLabel: "Plata 925",
    image: "/optimized/products/medalla-san-benito-catalogo.webp",
    alt: "Medalla San Benito de plata 925",
    position: "50% 45%",
    message: "Hola Cuore, quiero consultar por la Medalla San Benito.",
  },
  {
    name: "Gargantilla",
    category: "collares",
    categoryLabel: "Plata 925",
    image: "/optimized/products/gargantilla-catalogo.webp",
    alt: "Gargantilla de plata 925",
    position: "50% 42%",
    message: "Hola Cuore, quiero consultar por la gargantilla.",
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
    name: "Anillo Eterna",
    category: "anillos",
    categoryLabel: "Plata 925 con circonios",
    image: "/optimized/products/anillo-eterna-portada.webp",
    alt: "Anillo Eterna de plata 925 con circonios",
    position: "50% 42%",
    message: "Hola Cuore, quiero consultar por el Anillo Eterna.",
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
    name: "Anillo de promesa",
    category: "anillos",
    categoryLabel: "Plata 925",
    image: "/optimized/products/anillo-promesa-portada.webp",
    alt: "Anillo de promesa de plata 925",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el anillo de promesa.",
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
            src="/optimized/banners/joyeria-portada.webp"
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

              <div className="jewelry-grid">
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
          className={`jewelry-container jewelry-alliances ${
            showsOnlyAlliances ? "jewelry-alliances--only" : ""
          }`}
          id="alianzas"
          aria-labelledby="alliances-title"
        >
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
