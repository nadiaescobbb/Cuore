
import { useState } from "react";
import "./Relojeria.css";

const WHATSAPP_URL = "https://wa.me/5492964557378";
const INITIAL_LIMIT = 12;

const brands = [
  "Bulova",
  "Citizen",
  "Ferrari",
  "Festina",
  "Hugo Boss",
  "Hummer",
  "Maxima",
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

type CasioLine = "todos" | "edifice" | "g-shock" | "clasicos";

type WatchLine = Exclude<CasioLine, "todos">;

type Watch = {
  id: string;
  name: string;
  image: string;
  line: WatchLine;
  lineLabel: string;
  detail?: string;
};

const casioLines: { value: CasioLine; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "edifice", label: "Edifice" },
  { value: "g-shock", label: "G-Shock" },
  { value: "clasicos", label: "Clásicos" },
];

const watches: Watch[] = [
  // EDIFICE
  {
    id: "EFR-552D-1AV",
    name: "Casio Edifice EFR-552D-1AV",
    image: "/casioedifice/casio-EFR-552D-1AV.webp",
    line: "edifice",
    lineLabel: "Casio · Edifice",
    detail: "Acero inoxidable · WR 100M",
  },
  {
    id: "EF338DB-7AV",
    name: "Casio Edifice EF338DB-7AV",
    image: "/casioedifice/casio-EF338DB-7AV.webp",
    line: "edifice",
    lineLabel: "Casio · Edifice",
    detail: "Acero y bisel cobre · WR 100M",
  },
  {
    id: "EF-328D-1A",
    name: "Casio Edifice EF-328D-1A",
    image: "/casioedifice/casio-EF-328D-1A.webp",
    line: "edifice",
    lineLabel: "Casio · Edifice",
    detail: "Acero inoxidable · WR 100M",
  },
  {
    id: "EF-334D-5A",
    name: "Casio Edifice EF-334D-5A",
    image: "/casioedifice/casio-EF-334D-5A.webp",
    line: "edifice",
    lineLabel: "Casio · Edifice",
    detail: "Acero inoxidable · WR 100M",
  },
  {
    id: "EF-129D-7A",
    name: "Casio Edifice EF-129D-7A",
    image: "/casioedifice/EF-129D-7A.webp",
    line: "edifice",
    lineLabel: "Casio · Edifice",
    detail: "Acero inoxidable · Water Resist 100M",
  },
  {
    id: "EF-339G-9A",
    name: "Casio Edifice EF-339G-9A",
    image: "/casioedifice/Casio-EF-339G-9A.webp",
    line: "edifice",
    lineLabel: "Casio · Edifice",
    detail: "Acero tono cobre · WR 100M",
  },

  // G-SHOCK
  {
    id: "GW-8900-1JF",
    name: "Casio G-Shock GW-8900-1JF",
    image: "/gshock/GW-8900-1JF.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
    detail: "Tough Solar · Water 20BAR Resist",
  },
  {
    id: "GA-110FC-1AJF",
    name: "Casio G-Shock GA-110FC-1AJF",
    image: "/gshock/GA-110FC-1AJF.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
  },
  {
    id: "DW-6900AC-2JF",
    name: "Casio G-Shock DW-6900AC-2JF",
    image: "/gshock/DW-6900AC-2JF.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
    detail: "Digital",
  },
  {
    id: "SGW-1000-1A",
    name: "Casio SGW-1000-1A",
    image: "/gshock/SGW-1000-1A.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
    detail: "Digital",
  },
  {
    id: "SGW100-2B",
    name: "Casio SGW100-2B",
    image: "/gshock/SGW100-2B.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
    detail: "Digital",
  },
  {
    id: "GLX-6900-1JF",
    name: "Casio G-Shock GLX-6900-1JF",
    image: "/gshock/GLX-6900-1JF.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
  },
  {
    id: "GLS-8900-9",
    name: "Casio G-Shock GLS-8900-9",
    image: "/gshock/GLS-8900-9.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
  },
  {
    id: "GD-110-2JF",
    name: "Casio G-Shock GD-110-2JF",
    image: "/gshock/GD-110-2JF.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
  },
  {
    id: "GA700-4A",
    name: "Casio G-Shock GA700-4A",
    image: "/gshock/GA700-4A.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
  },
  {
    id: "GA-300A-1AJF",
    name: "Casio G-Shock GA-300A-1AJF",
    image: "/gshock/GA-300A-1AJF.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
  },
  {
    id: "GA-200RG-1A",
    name: "Casio G-Shock GA-200RG-1A",
    image: "/gshock/GA-200RG-1A.webp",
    line: "g-shock",
    lineLabel: "Casio · G-Shock",
    detail: "Negro y cobre",
  },

  // CLÁSICOS
  {
    id: "MTPE130D-2A",
    name: "Casio MTPE130D-2A",
    image: "/casioedifice/Casio-MTPE130D-2A.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
    detail: "Acero inoxidable plata · Resistente al agua",
  },
  {
    id: "AMW-810D-9AV",
    name: "Casio AMW-810D-9AV",
    image: "/casioedifice/casio-AMW-810D-9AV.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
    detail: "Acero inoxidable · WR 50M",
  },
  {
    id: "MTP-1336D-1A",
    name: "Casio MTP-1336D-1A",
    image: "/casioclasico/MTP-1336D-1A.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
  {
    id: "MTP-VT01L-7B2",
    name: "Casio MTP-VT01L-7B2",
    image: "/casioclasico/MTP-VT01L-7B2.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
    detail: "Malla de cuero",
  },
  {
    id: "MTP-1335D-7AV",
    name: "Casio MTP-1335D-7AV",
    image: "/casioclasico/MTP-1335D-7AV.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
    detail: "WR 50M",
  },
  {
    id: "MTP-1130A-7A",
    name: "Casio MTP-1130A-7A",
    image: "/casioclasico/MTP-1130A-7A.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
  {
    id: "MTP-V002SG-9A",
    name: "Casio MTP-V002SG-9A",
    image: "/casioclasico/MTP-V002SG-9A.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
  {
    id: "MTP-1303D-1A",
    name: "Casio MTP-1303D-1A",
    image: "/casioclasico/MTP-1303D-1A.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
  {
    id: "MTP-1141A-7A",
    name: "Casio MTP-1141A-7A",
    image: "/casioclasico/MTP-1141A-7A.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
  {
    id: "MTP-1128G-9A",
    name: "Casio MTP-1128G-9A",
    image: "/casioclasico/MTP-1128G-9A.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
  {
    id: "LTP-1130N-7BR",
    name: "Casio LTP-1130N-7BR",
    image: "/casioclasico/LTP-1130N-7BR.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
  {
    id: "LTP-1215A-2A2DF",
    name: "Casio LTP-1215A-2A2DF",
    image: "/casioclasico/LTP-1215A-2A2DF.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
  {
    id: "MTP-1239D-7A",
    name: "Casio MTP-1239D-7A",
    image: "/casioclasico/MTP-1239D-7A.webp",
    line: "clasicos",
    lineLabel: "Casio · Clásicos",
  },
];

function createWhatsAppUrl(message: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export default function Relojeria() {
  const [activeBrand, setActiveBrand] = useState<BrandFilter>("todos");
  const [activeLine, setActiveLine] = useState<CasioLine>("todos");
  const [expanded, setExpanded] = useState(false);

  const filteredWatches =
    activeBrand === "todos"
      ? watches
      : activeBrand === "Casio"
        ? watches.filter(
            (watch) =>
              activeLine === "todos" || watch.line === activeLine,
          )
        : [];

  const visibleWatches = expanded
    ? filteredWatches
    : filteredWatches.slice(0, INITIAL_LIMIT);

  const hasMoreWatches =
    filteredWatches.length > INITIAL_LIMIT && !expanded;

  function handleBrandChange(brand: BrandFilter) {
    setActiveBrand(brand);
    setActiveLine("todos");
    setExpanded(false);
  }

  function handleLineChange(line: CasioLine) {
    setActiveLine(line);
    setExpanded(false);
  }

  const emptyMessage =
    activeBrand === "todos"
      ? ""
      : `Hola Cuore, quiero consultar por relojes ${activeBrand}.`;

  return (
    <main className="watch-page">
      <div className="watch-page__container">
        <section className="watch-intro" aria-labelledby="watch-title">
          <div className="watch-intro__text">
            <h1 id="watch-title">Relojería</h1>
            <p>
              Relojes Casio y de otras marcas, clásicos y deportivos.
              Reparamos relojes en nuestro taller.
            </p>
          </div>

          <div
            className="watch-filters"
            role="group"
            aria-label="Filtrar por marca"
          >
            <button
              type="button"
              className={`watch-filter ${
                activeBrand === "todos" ? "is-active" : ""
              }`}
              aria-pressed={activeBrand === "todos"}
              onClick={() => handleBrandChange("todos")}
            >
              Todas las marcas
            </button>

            <button
              type="button"
              className={`watch-filter ${
                activeBrand === "Casio" ? "is-active" : ""
              }`}
              aria-pressed={activeBrand === "Casio"}
              onClick={() => handleBrandChange("Casio")}
            >
              Casio
            </button>

            {brands.map((brand) => (
              <button
                key={brand}
                type="button"
                className={`watch-filter ${
                  activeBrand === brand ? "is-active" : ""
                }`}
                aria-pressed={activeBrand === brand}
                onClick={() => handleBrandChange(brand)}
              >
                {brand}
              </button>
            ))}
          </div>

          {activeBrand === "Casio" && (
            <div
              className="watch-filters watch-filters--sub"
              role="group"
              aria-label="Filtrar categorías Casio"
            >
              {casioLines.map((line) => (
                <button
                  key={line.value}
                  type="button"
                  className={`watch-filter ${
                    activeLine === line.value ? "is-active" : ""
                  }`}
                  aria-pressed={activeLine === line.value}
                  onClick={() => handleLineChange(line.value)}
                >
                  {line.label}
                </button>
              ))}
            </div>
          )}
        </section>

        {filteredWatches.length > 0 ? (
          <section
            className="watch-catalog"
            aria-label="Catálogo de relojes"
            aria-live="polite"
          >
            <div className="watch-grid">
              {visibleWatches.map((watch, index) => (
                <a
                  key={watch.id}
                  className="watch-card"
                  href={createWhatsAppUrl(
                    `Hola Cuore, quiero consultar por ${watch.name}`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Consultar por ${watch.name} por WhatsApp`}
                >
                  <div className="watch-card__image">
                    <img
                      src={watch.image}
                      alt={watch.name}
                      loading={index < 4 ? "eager" : "lazy"}
                    />
                  </div>

                  <div className="watch-card__info">
                    <h2>{watch.name}</h2>
                    <p>{watch.lineLabel}</p>
                    {watch.detail && <p>{watch.detail}</p>}
                  </div>

                  <span className="watch-card__action">
                    Consultar por este reloj
                    <span aria-hidden="true">→</span>
                  </span>
                </a>
              ))}
            </div>

            {hasMoreWatches && (
              <div className="watch-more">
                <button
                  type="button"
                  className="watch-more__button"
                  onClick={() => setExpanded(true)}
                >
                  Ver más relojes
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            )}
          </section>
        ) : (
          <section className="watch-empty" aria-live="polite">
            <h2>{activeBrand}</h2>
            <p>
              Consultanos por disponibilidad de relojes de esta marca.
            </p>
            <a
              href={createWhatsAppUrl(emptyMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="watch-empty__link"
            >
              Consultar por WhatsApp
              <span aria-hidden="true">→</span>
            </a>
          </section>
        )}

        <section
          className="watch-service"
          id="featured-servicio"
          aria-labelledby="watch-service-title"
        >
          <div className="watch-service__image">
            <img
              src="/destacados-relojeria.webp"
              alt="Servicio técnico de relojes"
              loading="lazy"
            />
          </div>

          <div className="watch-service__content">
            <span className="watch-service__eyebrow">
              CUORE · RELOJERÍA
            </span>
            <h2 id="watch-service-title">Servicio técnico propio</h2>
            <p>Reparamos relojes en nuestro taller.</p>
            <a
              href={createWhatsAppUrl(
                "Hola Cuore, quiero consultar por una reparación de reloj",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="watch-service__link"
            >
              Consultar por una reparación
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
