
import { useState } from "react";
import "./Joyeria.css";

type JewelryCategory =
  | "todas"
  | "alianzas"
  | "anillos"
  | "collares"
  | "pulseras"
  | "aros";

interface JewelryProduct {
  name: string;
  category: Exclude<JewelryCategory, "todas" | "alianzas">;
  categoryLabel: string;
  image: string;
  alt: string;
  message: string;
}

const WHATSAPP_URL = "https://wa.me/5492964557378";

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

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
    name: "Cadena Serafina - Plata 925",
    category: "collares",
    categoryLabel: "Collares · Plata 925",
    image: "/joyeria-portada.jpg",
    alt: "Cadena de plata 925",
    message: "Hola Cuore, quiero consultar por Cadena Serafina - Plata 925.",
  },
  {
    name: "Pulsera de eslabones",
    category: "pulseras",
    categoryLabel: "Pulseras",
    image: "/pulceras-portada.webp",
    alt: "Pulsera de plata",
    message: "Hola Cuore, quiero consultar por Pulsera de eslabones.",
  },
  {
    name: "Aros argolla clásicos",
    category: "aros",
    categoryLabel: "Aros",
    image: "/aros-portada.jpg",
    alt: "Aros argolla clásicos",
    message: "Hola Cuore, quiero consultar por Aros argolla clásicos.",
  },
  {
    name: "Medalla San Benito",
    category: "collares",
    categoryLabel: "Collares · Plata 925",
    image: "/medallasanbenito-plata925.jpg",
    alt: "Medalla San Benito en plata 925",
    message: "Hola Cuore, quiero consultar por Medalla San Benito en Plata 925.",
  },
  {
    name: "Gargantilla Plata 925",
    category: "collares",
    categoryLabel: "Collares · Plata 925",
    image: "/gargantilla-plata925.jpg",
    alt: "Gargantilla de plata 925",
    message: "Hola Cuore, quiero consultar por Gargantilla Plata 925.",
  },
  {
    name: "Anillo sello Plata y Oro",
    category: "anillos",
    categoryLabel: "Anillos · Plata con aplique en oro",
    image: "/anillo-plataconoro.webp",
    alt: "Anillo sello de plata y oro",
    message: "Hola Cuore, quiero consultar por Anillo sello Plata y Oro.",
  },
  {
    name: "Anillo Eterna",
    category: "anillos",
    categoryLabel: "Anillos · Plata 925 y circonios · Hecho a medida en taller",
    image: "/AnilloEterna-Plata925yCirconios.jpg",
    alt: "Anillo Eterna en plata 925 y circonios",
    message:
      "Hola Cuore, quiero consultar por Anillo Eterna en Plata 925 y circonios.",
  },
  {
    name: "Anillo Alis - Oro 18K",
    category: "anillos",
    categoryLabel: "Anillos · Oro 18 kt",
    image: "/anillo-oro18k.webp",
    alt: "Anillo Alis de oro 18 kt",
    message: "Hola Cuore, quiero consultar por Anillo Alis - Oro 18K.",
  },
  {
    name: "Anillo de promesa - Plata 925",
    category: "anillos",
    categoryLabel: "Anillos · Plata 925",
    image: "/anillodepromesa-plata925.webp",
    alt: "Anillo de promesa en plata 925",
    message: "Hola Cuore, quiero consultar por Anillo de promesa - Plata 925.",
  },
];

function Joyeria() {
  const [activeFilter, setActiveFilter] =
    useState<JewelryCategory>("todas");

  const visibleProducts =
    activeFilter === "todas"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const showFeaturedAlliance =
    activeFilter === "todas" || activeFilter === "alianzas";

  const allianceMessage =
    "Hola Cuore, quiero consultar por alianzas.";

  return (
    <main className="jewelry-page">
      <div className="jewelry-container">
        {/* Encabezado y filtros */}
        <section className="jewelry-intro">
          <div className="jewelry-intro__content">
            <h1>Joyería</h1>
            <p>
              Recorré nuestras piezas y escribinos por WhatsApp para consultar
              disponibilidad, medidas y opciones en el local.
            </p>
          </div>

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
        </section>

        {/* Alianzas destacadas */}
        {showFeaturedAlliance && (
          <section
            className="jewelry-featured"
            aria-labelledby="featured-alliances-title"
          >
            <a
              href={whatsappLink(allianceMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="jewelry-featured__image"
              aria-label="Consultar por alianzas"
            >
              <img
                src="/alianza-portada.webp"
                alt="Alianzas fabricadas en Cuore"
                loading="lazy"
              />
            </a>

            <div className="jewelry-featured__content">
              <h2 id="featured-alliances-title">Alianzas</h2>
              <p>
                Las fabricamos en nuestro taller, en plata 925 y oro 18 kt.
              </p>

              <a
                href={whatsappLink(allianceMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="jewelry-arrow-link"
              >
                Consultar por alianzas <span aria-hidden="true">→</span>
              </a>
            </div>
          </section>
        )}

        {/* Catálogo */}
        {visibleProducts.length > 0 ? (
          <section
            className="jewelry-grid"
            aria-label="Piezas de joyería"
            aria-live="polite"
          >
            {visibleProducts.map((product) => (
              <a
                key={product.name}
                href={whatsappLink(product.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="jewelry-product"
              >
                <div className="jewelry-product__image">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                  />
                </div>

                <div className="jewelry-product__info">
                  <h2>{product.name}</h2>
                  <p>{product.categoryLabel}</p>
                </div>

                <span className="jewelry-product__action">
                  Consultar por esta pieza
                  <span aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </section>
        ) : (
          !showFeaturedAlliance && (
            <p className="jewelry-empty">
              No hay piezas disponibles en esta categoría por el momento.
            </p>
          )
        )}
      </div>
    </main>
  );
}

export default Joyeria;
