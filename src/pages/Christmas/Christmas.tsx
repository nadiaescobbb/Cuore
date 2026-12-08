import { useCallback, useMemo, useRef, useState } from "react";
import "./Christmas.css";
import {
  christmasCategoryDefinitions,
  christmasInventory,
  type ChristmasCategory,
} from "./christmasInventory";
import {
  GENERAL_WHATSAPP_URL,
  MAPS_URL,
  STORE_ADDRESS,
  STORE_CITY,
} from "./christmasContact";
import ChristmasCategoryPicker from "./components/ChristmasCategoryPicker";
import ChristmasProductCard from "./components/ChristmasProductCard";
import { useMediaQuery } from "../../hooks/useMediaQuery";

// Primera carga y cantidad que suma "Ver más" en cada ancho.
const PAGE_SIZE = {
  desktop: { first: 9, step: 8 },
  mobile: { first: 7, step: 6 },
} as const;

function Christmas() {
  const [activeCategory, setActiveCategory] = useState<ChristmasCategory>(
    christmasCategoryDefinitions[0].id,
  );
  const [extraPages, setExtraPages] = useState(0);
  const isMobile = useMediaQuery("(max-width: 700px)");

  const pageSize = isMobile ? PAGE_SIZE.mobile : PAGE_SIZE.desktop;
  const visibleCount = pageSize.first + extraPages * pageSize.step;

  const products = useMemo(
    () => christmasInventory.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  const pickerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const activeIndex = christmasCategoryDefinitions.findIndex(
    (category) => category.id === activeCategory,
  );
  const activeLabel = christmasCategoryDefinitions[activeIndex]?.label ?? "";
  // Después de la última categoría vuelve a la primera.
  const nextCategory =
    christmasCategoryDefinitions[(activeIndex + 1) % christmasCategoryDefinitions.length];

  const handleSelectCategory = useCallback((category: ChristmasCategory) => {
    setActiveCategory(category);
    setExtraPages(0);
  }, []);

  const handleNextCategory = () => {
    handleSelectCategory(nextCategory.id);
    pickerRef.current?.scrollIntoView({ block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  };

  return (
    <main className="christmas">
      <section className="christmas-opening" aria-labelledby="christmas-title">
        <picture className="christmas-opening__photo">
          <source
            media="(max-width: 700px)"
            srcSet="/optimized/banners/portada-navidad-mob.webp"
          />
          <img
            src="/optimized/banners/portada-navidad-des.webp"
            alt="Papá Noel con cajas de regalo de Cuore"
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        <div className="christmas-opening__copy">
          <h1 id="christmas-title">Navidad en Cuore</h1>
          <p>
            Una selección de temporada para preparar la casa para las fiestas:
            pesebres, árboles, Papá Noel y adornos. Todo está en el local, y podés
            consultar por cada producto por WhatsApp.
          </p>
          <a
            className="christmas-button christmas-button--light"
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </section>

      <div className="christmas-picker" id="productos" ref={pickerRef}>
        <ChristmasCategoryPicker
          categories={christmasCategoryDefinitions}
          activeCategory={activeCategory}
          onSelect={handleSelectCategory}
        />
      </div>

      <section className="christmas-container christmas-catalog" aria-labelledby="christmas-catalog-title">
        <h2 id="christmas-catalog-title" aria-live="polite" tabIndex={-1} ref={headingRef}>
          {activeLabel}
        </h2>

        <ul className="christmas-products">
          {products.slice(0, visibleCount).map((product, index) => (
            <ChristmasProductCard
              key={product.id}
              product={product}
              isFeatured={index === 0}
              isPriority={index < 3}
            />
          ))}
        </ul>

        <div className="christmas-catalog__actions">
          {visibleCount < products.length && (
            <button
              type="button"
              className="christmas-button christmas-button--dark"
              onClick={() => setExtraPages((pages) => pages + 1)}
            >
              Ver más
            </button>
          )}
          <button
            type="button"
            className="christmas-button christmas-button--soft christmas-catalog__next"
            aria-label={`Pasar a la categoría ${nextCategory.label}`}
            onClick={handleNextCategory}
          >
            Ver {nextCategory.label}
          </button>
        </div>
      </section>

      <section className="christmas-store" aria-labelledby="christmas-store-title">
        <div className="christmas-store__photo">
          <img
            src="/hero.webp"
            alt={`Frente del local de Cuore en ${STORE_ADDRESS}, Río Grande`}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="christmas-store__copy">
          <h2 id="christmas-store-title">Vení a verlos al local</h2>
          <p>
            {STORE_ADDRESS}
            <br />
            {STORE_CITY}
          </p>
          <p className="christmas-store__history">Más de 40 años en el rubro.</p>
          <div className="christmas-store__actions">
            <a
              className="christmas-button"
              href={GENERAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>
            <a className="christmas-store__map" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Cómo llegar
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Christmas;
