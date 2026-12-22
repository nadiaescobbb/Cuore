import { useCallback, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./Christmas.css";
import {
  christmasCategoryDefinitions,
  christmasInventory,
  type ChristmasCategory,
} from "./christmasInventory";
import { GENERAL_WHATSAPP_URL, MAPS_URL } from "./christmasContact";
import ChristmasCategoryPicker from "./components/ChristmasCategoryPicker";
import ChristmasProductCard from "./components/ChristmasProductCard";

// Productos que se ven al entrar y que suma cada "Ver más".
const PAGE_SIZE = 8;

function Christmas() {
  // La portada enlaza a una categoría puntual: /navidad?categoria=arboles
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<ChristmasCategory>(
    () =>
      (
        christmasCategoryDefinitions.find(
          (category) => category.id === searchParams.get("categoria"),
        ) ?? christmasCategoryDefinitions[0]
      ).id,
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const products = useMemo(
    () =>
      christmasInventory.filter(
        (product) => product.category === activeCategory,
      ),
    [activeCategory],
  );

  const pickerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const activeIndex = christmasCategoryDefinitions.findIndex(
    (category) => category.id === activeCategory,
  );
  const active = christmasCategoryDefinitions[activeIndex];
  // Después de la última categoría vuelve a la primera.
  const next =
    christmasCategoryDefinitions[
      (activeIndex + 1) % christmasCategoryDefinitions.length
    ];

  const handleSelectCategory = useCallback((category: ChristmasCategory) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const handleNextCategory = () => {
    handleSelectCategory(next.id);
    pickerRef.current?.scrollIntoView({ block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  };

  return (
    <main className="christmas">
      {/* APERTURA */}
      <section className="christmas-opening" aria-labelledby="christmas-title">
        <img
          src="/portada-navidad-liviana.webp"
          alt="Papá Noel saludando frente a la vidriera de Cuore, con arbolitos y luces"
          width={916}
          height={1563}
          fetchPriority="high"
        />

        <div className="christmas-opening__copy">
          <h1 id="christmas-title">Renová la Navidad</h1>
          <p className="christmas-opening__date">Hasta el 31 de diciembre</p>
          <p>
            Más de 140 adornos, pesebres, árboles y cosas para la casa. Está
            todo en el local.
          </p>

          <a
            className="christmas-button"
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section
        className="christmas-container christmas-catalog"
        aria-label="Productos de Navidad"
      >
        <div id="productos" ref={pickerRef}>
          <ChristmasCategoryPicker
            categories={christmasCategoryDefinitions}
            activeCategory={activeCategory}
            onSelect={handleSelectCategory}
          />
        </div>

        <div className="christmas-catalog__head">
          <h2 aria-live="polite" tabIndex={-1} ref={headingRef}>
            {active.label}
          </h2>
          <p>Tocá el que te guste y te pasamos el precio por WhatsApp.</p>
        </div>

        <ul className="christmas-products">
          {products.slice(0, visibleCount).map((product) => (
            <ChristmasProductCard key={product.id} product={product} />
          ))}
        </ul>

        <div className="christmas-catalog__actions">
          {visibleCount < products.length && (
            <button
              type="button"
              className="christmas-button christmas-button--ghost"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              Ver más {active.unit}
            </button>
          )}

          <button
            type="button"
            className="christmas-link"
            onClick={handleNextCategory}
          >
            Seguir con {next.shortLabel ?? next.label}
          </button>
        </div>
      </section>

      {/* LOCAL */}
      <section
        className="christmas-container christmas-store"
        aria-labelledby="christmas-store-title"
      >
        <img
          src="/hero-1200.webp"
          srcSet="/hero-640.webp 640w, /hero-1200.webp 1200w, /hero.webp 2400w"
          sizes="(max-width: 760px) 150vw, min(100vw - 96px, 1344px)"
          alt="Frente del local de Cuore en Av. Manuel Belgrano 616, Río Grande"
          width={2400}
          height={960}
          loading="lazy"
          decoding="async"
        />

        <div className="christmas-store__data">
          <h2 id="christmas-store-title">Vení a verlos al local</h2>

          <div>
            <p className="christmas-store__address">
              Av.&nbsp;Manuel&nbsp;Belgrano&nbsp;616, Río&nbsp;Grande
            </p>

            <p>
              Lunes a sábados
              <br />
              10:00 a 13:00 y 16:00 a 20:30&nbsp;hs
            </p>

            <div className="christmas-store__actions">
              <a
                className="christmas-button christmas-button--ghost"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar
              </a>

              <a
                className="christmas-link"
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribir antes por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Christmas;
