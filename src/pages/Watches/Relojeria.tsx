
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import "./Relojeria.css";

const WHATSAPP_URL = "https://wa.me/5492964557378";
const INITIAL_VISIBLE = 4;
const VISIBLE_STEP = 4;

const createWhatsAppUrl = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

const brands = [
  "Bulova",
  "Citizen",
  "Ferrari",
  "Festina",
  "Hugo Boss",
  "Hummer",
  "Máxima",
  "Montreal",
  "Orient",
  "Puma",
  "Seiko",
  "Swatch",
  "Tissot",
  "Tommy Hilfiger",
  "Tressa",
] as const;

type BrandFilter = "todos" | "Casio" | (typeof brands)[number];

type WatchLine = "edifice" | "g-shock" | "clasicos";

type Watch = {
  id: string;
  name: string;
  image: string;
  line: WatchLine;
  detail?: string;
};

const lines: { key: WatchLine; label: string; short: string }[] = [
  { key: "edifice", label: "Casio Edifice", short: "Edifice" },
  { key: "g-shock", label: "Casio G-Shock", short: "G-Shock" },
  { key: "clasicos", label: "Casio Clásicos", short: "Clásicos" },
];

const watches: Watch[] = [
  // EDIFICE
  {
    id: "EFR-552D-1AV",
    name: "Casio Edifice EFR-552D-1AV",
    image: "/optimized/watches/casioedifice/casio-EFR-552D-1AV.webp",
    line: "edifice",
    detail: "Cronógrafo estándar",
  },
  {
    id: "EF338DB-7AV",
    name: "Casio Edifice EF338DB-7AV",
    image: "/optimized/watches/casioedifice/casio-EF338DB-7AV.webp",
    line: "edifice",
    detail: "Reloj analógico",
  },
  {
    id: "EF-328D-1A",
    name: "Casio Edifice EF-328D-1A",
    image: "/optimized/watches/casioedifice/casio-EF-328D-1A.webp",
    line: "edifice",
    detail: "Reloj analógico",
  },
  {
    id: "EF-334D-5A",
    name: "Casio Edifice EF-334D-5A",
    image: "/optimized/watches/casioedifice/casio-EF-334D-5A.webp",
    line: "edifice",
    detail: "Reloj analógico",
  },
  {
    id: "EF-129D-7A",
    name: "Casio Edifice EF-129D-7A",
    image: "/optimized/watches/casioedifice/EF-129D-7A.webp",
    line: "edifice",
    detail: "Analógico de tres agujas",
  },
  {
    id: "EF-339G-9A",
    name: "Casio Edifice EF-339G-9A",
    image: "/optimized/watches/casioedifice/Casio-EF-339G-9A.webp",
    line: "edifice",
    detail: "Reloj analógico",
  },

  // G-SHOCK
  {
    id: "GW-8900-1JF",
    name: "Casio G-Shock GW-8900-1JF",
    image: "/optimized/watches/gshock/GW-8900-1JF.webp",
    line: "g-shock",
    detail: "Reloj digital",
  },
  {
    id: "GA-110FC-1AJF",
    name: "Casio G-Shock GA-110FC-1AJF",
    image: "/optimized/watches/gshock/GA-110FC-1AJF.webp",
    line: "g-shock",
    detail: "Reloj analógico-digital",
  },
  {
    id: "DW-6900AC-2JF",
    name: "Casio G-Shock DW-6900AC-2JF",
    image: "/optimized/watches/gshock/DW-6900AC-2JF.webp",
    line: "g-shock",
    detail: "Reloj digital",
  },
  {
    id: "SGW-1000-1A",
    name: "Casio SGW-1000-1A",
    image: "/optimized/watches/gshock/SGW-1000-1A.webp",
    line: "g-shock",
    detail: "Digital con triple sensor",
  },
  {
    id: "SGW100-2B",
    name: "Casio SGW100-2B",
    image: "/optimized/watches/gshock/SGW100-2B.webp",
    line: "g-shock",
    detail: "Digital con doble sensor",
  },
  {
    id: "GLX-6900-1JF",
    name: "Casio G-Shock GLX-6900-1JF",
    image: "/optimized/watches/gshock/GLX-6900-1JF.webp",
    line: "g-shock",
    detail: "Reloj digital",
  },
  {
    id: "GLS-8900-9",
    name: "Casio G-Shock GLS-8900-9",
    image: "/optimized/watches/gshock/GLS-8900-9.webp",
    line: "g-shock",
    detail: "Reloj digital",
  },
  {
    id: "GD-110-2JF",
    name: "Casio G-Shock GD-110-2JF",
    image: "/optimized/watches/gshock/GD-110-2JF.webp",
    line: "g-shock",
    detail: "Reloj digital",
  },
  {
    id: "GA700-4A",
    name: "Casio G-Shock GA700-4A",
    image: "/optimized/watches/gshock/GA700-4A.webp",
    line: "g-shock",
    detail: "Reloj analógico-digital",
  },
  {
    id: "GA-300A-1AJF",
    name: "Casio G-Shock GA-300A-1AJF",
    image: "/optimized/watches/gshock/GA-300A-1AJF.webp",
    line: "g-shock",
    detail: "Reloj analógico-digital",
  },
  {
    id: "GA-200RG-1A",
    name: "Casio G-Shock GA-200RG-1A",
    image: "/optimized/watches/gshock/GA-200RG-1A.webp",
    line: "g-shock",
    detail: "Reloj analógico-digital",
  },

  // CLÁSICOS
  {
    id: "MTPE130D-2A",
    name: "Casio MTPE130D-2A",
    image: "/optimized/watches/casioedifice/Casio-MTPE130D-2A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "AMW-810D-9AV",
    name: "Casio AMW-810D-9AV",
    image: "/optimized/watches/casioedifice/casio-AMW-810D-9AV.webp",
    line: "clasicos",
    detail: "Reloj analógico-digital",
  },
  {
    id: "MTP-1336D-1A",
    name: "Casio MTP-1336D-1A",
    image: "/optimized/watches/casioclasico/MTP-1336D-1A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "MTP-VT01L-7B2",
    name: "Casio MTP-VT01L-7B2",
    image: "/optimized/watches/casioclasico/Mtp-vt01l-7B2.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "MTP-1335D-7AV",
    name: "Casio MTP-1335D-7AV",
    image: "/optimized/watches/casioclasico/MTP-1335D-7AV.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "MTP-1130A-7A",
    name: "Casio MTP-1130A-7A",
    image: "/optimized/watches/casioclasico/MTP-1130A-7A.webp",
    line: "clasicos",
    detail: "Analógico de tres agujas",
  },
  {
    id: "MTP-V002SG-9A",
    name: "Casio MTP-V002SG-9A",
    image: "/optimized/watches/casioclasico/MTP-V002SG-9A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "MTP-1303D-1A",
    name: "Casio MTP-1303D-1A",
    image: "/optimized/watches/casioclasico/MTP-1303D-1A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "MTP-1141A-7A",
    name: "Casio MTP-1141A-7A",
    image: "/optimized/watches/casioclasico/MTP-1141A-7A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "MTP-1128G-9A",
    name: "Casio MTP-1128G-9A",
    image: "/optimized/watches/casioclasico/MTP-1128G-9A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "LTP-1130N-7BR",
    name: "Casio LTP-1130N-7BR",
    image: "/optimized/watches/casioclasico/LTP-1130N-7BR.webp",
    line: "clasicos",
    detail: "Analógico de tres agujas",
  },
  {
    id: "LTP-1215A-2A2DF",
    name: "Casio LTP-1215A-2A2DF",
    image: "/optimized/watches/casioclasico/LTP-1215A-2A2DF.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
  {
    id: "MTP-1239D-7A",
    name: "Casio MTP-1239D-7A",
    image: "/optimized/watches/casioclasico/MTP-1239D-7A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
];

const brandOptions: { label: string; value: BrandFilter }[] = [
  { label: "Todas las marcas", value: "todos" },
  { label: "Casio", value: "Casio" },
  ...brands.map((brand) => ({ label: brand, value: brand })),
];

export default function Relojeria() {
  const [brand, setBrand] = useState<BrandFilter>("todos");
  const [isBrandPanelOpen, setIsBrandPanelOpen] = useState(false);
  const [visibleByLine, setVisibleByLine] = useState<
    Record<WatchLine, number>
  >({
    edifice: INITIAL_VISIBLE,
    "g-shock": INITIAL_VISIBLE,
    clasicos: INITIAL_VISIBLE,
  });

  const selectWrapRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isBrandPanelOpen) return;

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (!selectWrapRef.current?.contains(event.target as Node)) {
        setIsBrandPanelOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      setIsBrandPanelOpen(false);
      selectRef.current?.focus();
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isBrandPanelOpen]);

  const brandLabel = brand === "todos" ? "Todas las marcas" : brand;
  const showsCasioLines = brand === "todos" || brand === "Casio";

  function handleBrandChange(value: BrandFilter) {
    setBrand(value);
    setIsBrandPanelOpen(false);
    selectRef.current?.focus();
  }

  function showMore(line: WatchLine) {
    setVisibleByLine((current) => ({
      ...current,
      [line]: current[line] + VISIBLE_STEP,
    }));
  }

  return (
    <main className="watch-page">
      <section className="rj-intro" aria-labelledby="watch-title">
        <div className="rj-container">
          <h1 className="rj-h1" id="watch-title">
            Relojería
          </h1>

          <p className="rj-p rj-intro__text">
            Casio Edifice, G-Shock y clásicos, y relojes de otras marcas. Todos
            tienen dos años de garantía.
          </p>
        </div>
      </section>

      <section className="rj-band" aria-label="Reloj Casio en uso">
        <div className="rj-container">
          <figure>
            <img
              src="/optimized/banners/banner-relojeria.webp"
              alt="Relojes banner publicitario"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="rj-catalog" aria-label="Catálogo de relojes">
        <div className="rj-container">
          <div className="rj-brandbar">
            <div className="rj-select-wrap" ref={selectWrapRef}>
              <button
                type="button"
                className="rj-select"
                ref={selectRef}
                aria-expanded={isBrandPanelOpen}
                aria-controls="brand-panel"
                onClick={() => setIsBrandPanelOpen((current) => !current)}
              >
                <span className="rj-select__group">
                  <span className="rj-select__label">Marca</span>
                  <span className="rj-select__value">{brandLabel}</span>
                </span>
                <span className="rj-select__icon" aria-hidden="true">
                  <ChevronDown size={16} />
                </span>
              </button>

              {isBrandPanelOpen && (
                <ul className="rj-panel" id="brand-panel">
                  {brandOptions.map((option) => (
                    <li key={option.value}>
                      <button
                        type="button"
                        className={`rj-panel__option ${
                          brand === option.value ? "is-selected" : ""
                        }`}
                        aria-pressed={brand === option.value}
                        onClick={() => handleBrandChange(option.value)}
                      >
                        {option.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {showsCasioLines ? (
            lines.map((line) => {
              const lineWatches = watches.filter(
                (watch) => watch.line === line.key,
              );
              const visibleCount = visibleByLine[line.key];
              const shownWatches = lineWatches.slice(0, visibleCount);
              const remaining = lineWatches.length - shownWatches.length;
              const moreLabel = `Ver ${remaining} modelos más de ${line.short}`;

              return (
                <section
                  className="rj-group"
                  key={line.key}
                  aria-labelledby={`rj-line-${line.key}`}
                >
                  <div className="rj-group__head">
                    <h2
                      className="rj-h2"
                      id={`rj-line-${line.key}`}
                    >
                      {line.label}
                    </h2>

                    <p className="rj-group__count">
                      {lineWatches.length} modelos
                    </p>

                    {remaining > 0 && (
                      <button
                        type="button"
                        className="rj-group__more"
                        aria-label={moreLabel}
                        onClick={() => showMore(line.key)}
                      >
                        Ver más
                      </button>
                    )}
                  </div>

                  <div className="rj-grid">
                    {shownWatches.map((watch) => (
                      <a
                        key={watch.id}
                        className="rj-card"
                        href={createWhatsAppUrl(
                          `Hola Cuore, quiero consultar por el reloj ${watch.name}.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Consultar por ${watch.name} en WhatsApp`}
                      >
                        <span className="rj-card__media">
                          <img
                            src={watch.image}
                            alt={watch.name}
                            loading="lazy"
                            decoding="async"
                          />
                        </span>

                        <span className="rj-card__info">
                          <span className="rj-card__code">{watch.id}</span>
                          {watch.detail && (
                            <span className="rj-card__detail">
                              {watch.detail}
                            </span>
                          )}
                        </span>
                      </a>
                    ))}
                  </div>

                  {remaining > 0 && (
                    <button
                      type="button"
                      className="rj-group__more rj-group__more--mobile"
                      aria-label={moreLabel}
                      onClick={() => showMore(line.key)}
                    >
                      Ver más
                    </button>
                  )}
                </section>
              );
            })
          ) : (
            <section className="rj-brand" aria-labelledby="rj-brand-title">
              <h2 className="rj-h2" id="rj-brand-title">
                {brand}
              </h2>

              <p className="rj-p rj-brand__text">
                Consultá por WhatsApp qué modelos de {brand} tenemos en el
                local.
              </p>

              <a
                className="rj-btn"
                href={createWhatsAppUrl(
                  `Hola Cuore, quiero consultar por relojes ${brand}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </section>
          )}
        </div>
      </section>

      <section className="rj-close" aria-labelledby="rj-close-title">
        <div className="rj-container rj-close__grid">
          <div className="rj-close__text">
            <h2 className="rj-h2" id="rj-close-title">
              Reparación de relojes
            </h2>

            <p className="rj-p">Los reparamos en nuestro taller de Río Grande.</p>
          </div>

          <div className="rj-close__aside">
            <div className="rj-close__facts">
              <p className="rj-fact">Envíos en Tierra del Fuego</p>
              <p className="rj-fact">3 y 6 cuotas sin interés</p>
            </div>

            <a
              className="rj-btn"
              href={createWhatsAppUrl(
                "Hola Cuore, quiero consultar por una reparación de reloj.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por una reparación
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
