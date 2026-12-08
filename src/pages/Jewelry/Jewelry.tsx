
import { useEffect, useRef, useState } from "react";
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
  message: string;
}

const WHATSAPP_URL = "https://wa.me/5492964557378";

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

const ALLIANCE_MESSAGE = "Hola Cuore, quiero consultar por alianzas.";

const GENERAL_MESSAGE =
  "Hola Cuore, quiero consultar por una pieza de joyería.";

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
    image: "/optimized/products/joyeria-portada.webp",
    alt: "Cadena Serafina de plata 925",
    position: "50% 54%",
    message: "Hola Cuore, quiero consultar por la Cadena Serafina.",
  },
  {
    name: "Pulsera de eslabones",
    category: "pulseras",
    categoryLabel: "",
    image: "/pulceras-portada.webp",
    alt: "Pulsera de eslabones de plata",
    position: "50% 55%",
    message: "Hola Cuore, quiero consultar por la pulsera de eslabones.",
  },
  {
    name: "Aros argolla clásicos",
    category: "aros",
    categoryLabel: "",
    image: "/optimized/products/aros-portada.webp",
    alt: "Aros argolla clásicos",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por los aros argolla clásicos.",
  },
  {
    name: "Medalla San Benito",
    category: "collares",
    categoryLabel: "Plata 925",
    image: "/medalla-san-benito.jpg",
    alt: "Medalla San Benito de plata 925",
    position: "50% 45%",
    message: "Hola Cuore, quiero consultar por la Medalla San Benito.",
  },
  {
    name: "Gargantilla",
    category: "collares",
    categoryLabel: "Plata 925",
    image: "/optimized/products/gargantilla-plata925.webp",
    alt: "Gargantilla de plata 925",
    position: "50% 42%",
    message: "Hola Cuore, quiero consultar por la gargantilla.",
  },
  {
    name: "Anillo sello",
    category: "anillos",
    categoryLabel: "Plata con aplique en oro",
    image: "/anillo-plataconoro.webp",
    alt: "Anillo sello de plata con aplique en oro",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el anillo sello.",
  },
  {
    name: "Anillo Eterna",
    category: "anillos",
    categoryLabel: "Plata 925 con circonios",
    image: "/optimized/products/AnilloEterna-Plata925yCirconios.webp",
    alt: "Anillo Eterna de plata 925 con circonios",
    position: "50% 42%",
    message: "Hola Cuore, quiero consultar por el Anillo Eterna.",
  },
  {
    name: "Anillo Alis",
    category: "anillos",
    categoryLabel: "Oro 18 kt",
    image: "/anillo-oro18k.webp",
    alt: "Anillo Alis de oro 18 kt",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el Anillo Alis.",
  },
  {
    name: "Anillo de promesa",
    category: "anillos",
    categoryLabel: "Plata 925",
    image: "/anillodepromesa-plata925.webp",
    alt: "Anillo de promesa de plata 925",
    position: "50% 50%",
    message: "Hola Cuore, quiero consultar por el anillo de promesa.",
  },
];

function Joyeria() {
  const [activeFilter, setActiveFilter] =
    useState<JewelryCategory>("todas");

  const alliancesRef = useRef<HTMLElement>(null);

  const isAlliancesFilter = activeFilter === "alianzas";

  // Al elegir Alianzas la grilla se retira y el bloque pasa a ser el
  // contenido: lo llevamos a la vista en lugar de dejar el hueco.
  useEffect(() => {
    if (!isAlliancesFilter) return;

    alliancesRef.current?.scrollIntoView({ block: "start" });
  }, [isAlliancesFilter]);

  const visibleProducts =
    activeFilter === "todas" || isAlliancesFilter
      ? products
      : products.filter((product) => product.category === activeFilter);

  return (
    <main className="jewelry-page">
      <section className="jewelry-intro" aria-labelledby="jewelry-title">
        <div className="jewelry-container">
          <h1 id="jewelry-title">Joyería</h1>

          <p>
            Anillos, collares, pulseras, aros y alianzas en oro 18 kt, plata
            925 y plata con oro. Escribinos por WhatsApp para consultar
            disponibilidad y medidas.
          </p>
        </div>
      </section>

      <section
        className="jewelry-alliances"
        id="alianzas"
        ref={alliancesRef}
        aria-labelledby="alliances-title"
      >
        <div className="jewelry-container jewelry-alliances__grid">
          <a
            className="jewelry-alliances__media"
            href={whatsappLink(ALLIANCE_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Consultar por alianzas"
          >
            <img
              src="/optimized/products/alianzas-portada.webp"
              alt="Alianza de oro"
              fetchPriority="high"
              decoding="async"
            />
          </a>

          <div className="jewelry-alliances__content">
            <h2 id="alliances-title">Alianzas</h2>

            <p>
              Las fabricamos en nuestro taller de Río Grande, en plata 925,
              plata con oro y oro 18 kt.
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
        </div>
      </section>

      <section className="jewelry-catalog" aria-label="Piezas de joyería">
        <div className="jewelry-container">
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

          {!isAlliancesFilter &&
            (visibleProducts.length > 0 ? (
              <div className="jewelry-grid" aria-live="polite">
                {visibleProducts.map((product) => (
                  <a
                    key={product.name}
                    href={whatsappLink(product.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jewelry-product"
                    aria-label={`Consultar por ${product.name} en WhatsApp`}
                  >
                    <span className="jewelry-product__image">
                      <img
                        src={product.image}
                        alt={product.alt}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: product.position }}
                      />
                    </span>

                    <span className="jewelry-product__info">
                      <span className="jewelry-product__name">
                        {product.name}
                      </span>
                      {product.categoryLabel && (
                        <span className="jewelry-product__metal">
                          {product.categoryLabel}
                        </span>
                      )}
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="jewelry-empty">
                <p>No hay piezas en esta categoría.</p>

                <button
                  type="button"
                  className="jewelry-empty__reset"
                  aria-label="Ver todas las piezas"
                  onClick={() => setActiveFilter("todas")}
                >
                  Ver todas
                </button>
              </div>
            ))}
        </div>
      </section>

      <section className="jewelry-close" aria-labelledby="workshop-title">
        <div className="jewelry-container jewelry-close__grid">
          <div className="jewelry-close__text">
            <h2 id="workshop-title">Nuestro taller</h2>

            <p>
              Fabricamos alianzas y reparamos joyas y relojes.
            </p>
          </div>

          <div className="jewelry-close__aside">
            <p className="jewelry-fact">Envíos en Tierra del Fuego</p>
            <p className="jewelry-fact">3 y 6 cuotas sin interés</p>

            <a
              className="jewelry-button"
              href={whatsappLink(GENERAL_MESSAGE)}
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

export default Joyeria;
