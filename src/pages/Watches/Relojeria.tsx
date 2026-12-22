import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Relojeria.css";

const WHATSAPP_URL = "https://wa.me/5492964557378";

/** Modelos por línea en la vista "Todos". En celular el CSS muestra dos. */
const PREVIEW_COUNT = 4;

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
];

type WatchLine = "edifice" | "g-shock" | "clasicos";

type WatchFilter = "todos" | WatchLine | "marcas";

type Watch = {
  id: string;
  name: string;
  image: string;
  line: WatchLine;
  detail?: string;
};

const lines: { key: WatchLine; label: string }[] = [
  { key: "edifice", label: "Casio Edifice" },
  { key: "g-shock", label: "Casio G-Shock y deportivos" },
  { key: "clasicos", label: "Casio clásicos" },
];

const filters: { value: WatchFilter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "edifice", label: "Edifice" },
  { value: "g-shock", label: "G-Shock" },
  { value: "clasicos", label: "Clásicos" },
  { value: "marcas", label: "Otras marcas" },
];

/** Los primeros de cada línea son los que se ven en la vista "Todos". */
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

  // G-SHOCK Y DEPORTIVOS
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
    id: "GA-300A-1AJF",
    name: "Casio G-Shock GA-300A-1AJF",
    image: "/optimized/watches/gshock/GA-300A-1AJF.webp",
    line: "g-shock",
    detail: "Reloj analógico-digital",
  },
  {
    id: "GD-110-2JF",
    name: "Casio G-Shock GD-110-2JF",
    image: "/optimized/watches/gshock/GD-110-2JF.webp",
    line: "g-shock",
    detail: "Reloj digital",
  },
  {
    id: "GW-8900-1JF",
    name: "Casio G-Shock GW-8900-1JF",
    image: "/optimized/watches/gshock/GW-8900-1JF.webp",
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
    id: "GA700-4A",
    name: "Casio G-Shock GA700-4A",
    image: "/optimized/watches/gshock/GA700-4A.webp",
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
    id: "MTP-VT01L-7B2",
    name: "Casio MTP-VT01L-7B2",
    image: "/optimized/watches/casioclasico/Mtp-vt01l-7B2.webp",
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
    id: "MTP-1336D-1A",
    name: "Casio MTP-1336D-1A",
    image: "/optimized/watches/casioclasico/MTP-1336D-1A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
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
    id: "MTP-1239D-7A",
    name: "Casio MTP-1239D-7A",
    image: "/optimized/watches/casioclasico/MTP-1239D-7A.webp",
    line: "clasicos",
    detail: "Reloj analógico",
  },
];

function WatchCard({ watch }: { watch: Watch }) {
  return (
    <a
      className="rj-card"
      href={createWhatsAppUrl(
        `Hola Cuore, quiero consultar por el reloj ${watch.name}.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Consultar por ${watch.name} en WhatsApp`}
    >
      <img
        src={watch.image}
        alt={watch.name}
        width={704}
        height={880}
        loading="lazy"
        decoding="async"
      />
      <span className="rj-card__model">{watch.id}</span>
      {watch.detail && (
        <span className="rj-card__detail">{watch.detail}</span>
      )}
      <span className="rj-card__action">Consultar</span>
    </a>
  );
}

export default function Relojeria() {
  const [activeFilter, setActiveFilter] = useState<WatchFilter>("todos");
  const filtersRef = useRef<HTMLDivElement>(null);

  const showsAll = activeFilter === "todos";
  const showsOnlyBrands = activeFilter === "marcas";
  const activeLine = lines.find((line) => line.key === activeFilter);

  /** "Ver los…" está más abajo: además de filtrar, vuelve a los filtros. */
  function showLine(line: WatchLine) {
    setActiveFilter(line);

    const filterBar = filtersRef.current;
    filterBar
      ?.querySelector<HTMLButtonElement>(`[data-filter="${line}"]`)
      ?.focus({ preventScroll: true });
    filterBar?.scrollIntoView({ behavior: "instant", block: "start" });
  }

  return (
    <main className="watch-page">
      {/* PORTADA */}
      <div className="rj-container rj-cover">
        <picture>
          <source
            media="(max-width: 760px)"
            srcSet="/optimized/banners/relojeria-de-cerca-celular.webp"
          />
          <img
            src="/optimized/banners/relojeria-de-cerca.webp"
            alt="Tres relojes Casio: un G-Shock, un Edifice y un clásico con malla de cuero"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      {/* APERTURA */}
      <section className="rj-container rj-intro" aria-labelledby="watch-title">
        <h1 id="watch-title">Relojería</h1>

        <p>
          Casio Edifice, G-Shock y clásicos, y otras marcas. Todos con dos años
          de garantía. Tocá el reloj que te guste: por WhatsApp te pasamos
          precio y cuotas.
        </p>
      </section>

      {/* RELOJES */}
      <section className="rj-container" aria-label="Catálogo de relojes">
        <div
          className="rj-filters"
          ref={filtersRef}
          role="group"
          aria-label="Filtrar relojes por línea"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                className={`rj-filter ${isActive ? "rj-filter--active" : ""}`}
                data-filter={filter.value}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {showsAll &&
          lines.map((line) => {
            const lineWatches = watches.filter(
              (watch) => watch.line === line.key,
            );

            return (
              <section
                className="rj-line"
                key={line.key}
                aria-labelledby={`rj-line-${line.key}`}
              >
                <div className="rj-line__head">
                  <h2 id={`rj-line-${line.key}`}>{line.label}</h2>

                  <button
                    type="button"
                    className="rj-line__more"
                    aria-label={`Ver los ${lineWatches.length} modelos de ${line.label}`}
                    onClick={() => showLine(line.key)}
                  >
                    Ver los {lineWatches.length}
                  </button>
                </div>

                <div className="rj-grid rj-grid--preview">
                  {lineWatches.slice(0, PREVIEW_COUNT).map((watch) => (
                    <WatchCard key={watch.id} watch={watch} />
                  ))}
                </div>
              </section>
            );
          })}

        {activeLine && (
          <>
            <h2 className="rj-visually-hidden">{activeLine.label}</h2>

            <div className="rj-grid">
              {watches
                .filter((watch) => watch.line === activeLine.key)
                .map((watch) => (
                  <WatchCard key={watch.id} watch={watch} />
                ))}
            </div>
          </>
        )}
      </section>

      {/* OTRAS MARCAS */}
      {(showsAll || showsOnlyBrands) && (
        <section
          className={`rj-container rj-brands ${
            showsOnlyBrands ? "rj-brands--only" : ""
          }`}
          aria-labelledby="brands-title"
        >
          <div>
            <h2 id="brands-title">También trabajamos otras marcas</h2>

            <p>
              Tocá una marca y te contamos por WhatsApp qué modelos hay en el
              local.
            </p>
          </div>

          <ul>
            {brands.map((brand) => (
              <li key={brand}>
                <a
                  href={createWhatsAppUrl(
                    `Hola Cuore, quiero consultar por relojes ${brand}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Consultar por relojes ${brand} en WhatsApp`}
                >
                  {brand}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* PILAS, MALLAS Y CRISTALES */}
      <section
        className="rj-container rj-repair"
        aria-labelledby="repair-title"
      >
        <img
          src="/optimized/banners/taller-reloj-960.webp"
          srcSet="/optimized/banners/taller-reloj-960.webp 960w, /optimized/banners/destacados-relojeria.webp 1920w"
          sizes="(max-width: 760px) 150vw, 860px"
          alt="Manos trabajando sobre un reloj de acero con una pinza"
          width={1920}
          height={1280}
          loading="lazy"
          decoding="async"
        />

        <div className="rj-repair__copy">
          <h2 id="repair-title">Cambiamos pilas, mallas y cristales</h2>

          <p>
            Lo hacemos en el local, en Río&nbsp;Grande. No reparamos la maquinaria
            del reloj.
          </p>

          <a
            className="rj-btn"
            href={createWhatsAppUrl(
              "Hola Cuore, quiero consultar por un cambio de pila, malla o cristal para mi reloj.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </section>

      {/* CIERRE */}
      <section className="rj-container rj-close" aria-labelledby="close-title">
        <h2 id="close-title">¿Buscás otro modelo?</h2>

        <div>
          <p>
            Contanos qué reloj querés y te ayudamos a elegir. Hacemos envíos en
            Tierra del Fuego y tenés 3 y 6 cuotas sin interés.
          </p>

          <div className="rj-close__actions">
            <a
              className="rj-btn rj-btn--ghost"
              href={createWhatsAppUrl(
                "Hola Cuore, quiero consultar por un reloj.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>

            <Link className="rj-link" to="/joyeria">
              Ver joyería
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
