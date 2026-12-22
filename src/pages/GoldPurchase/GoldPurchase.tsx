import "./GoldPurchase.css";
import { MAPS_URL, whatsappLink } from "../Christmas/christmasContact";

const CONTACT_URL = whatsappLink(
  "Hola Cuore, quiero consultar por la compra de oro.",
);

const pieces = [
  {
    name: "Anillos y alianzas",
    message: "Hola Cuore, quiero vender un anillo de oro 18 kt.",
    image: "/optimized/gold/anillos.webp",
    alt: "Anillo dorado de varias bandas",
  },
  {
    name: "Cadenas y collares",
    message: "Hola Cuore, quiero vender una cadena de oro 18 kt.",
    image: "/optimized/gold/cadenas.webp",
    alt: "Cadena dorada gruesa sobre mármol blanco",
  },
  {
    name: "Pulseras y esclavas",
    message: "Hola Cuore, quiero vender una pulsera de oro 18 kt.",
    image: "/optimized/gold/pulseras.webp",
    alt: "Dos pulseras doradas de eslabones en una muñeca",
  },
  {
    name: "Aros",
    message: "Hola Cuore, quiero vender unos aros de oro 18 kt.",
    image: "/optimized/gold/aros.webp",
    alt: "Par de aros dorados tipo argolla",
  },
  {
    name: "Dijes y medallas",
    message: "Hola Cuore, quiero vender un dije de oro 18 kt.",
    image: "/optimized/gold/dijes.webp",
    alt: "Medalla dorada redonda y lisa",
  },
];

const steps = [
  { name: "Traés tu oro", detail: "Al local, en Av. Manuel Belgrano 616." },
  { name: "Lo tasamos", detail: "Con vos presente." },
  { name: "Te pagamos", detail: "En el momento y en efectivo." },
];

const questions = [
  {
    question: "¿Cuánto me pagan?",
    answer:
      "Depende del peso de tu pieza y del valor del oro ese día. Te lo decimos en el local, después de tasarla.",
  },
  {
    question: "¿Me pueden cotizar por WhatsApp?",
    answer:
      "Por WhatsApp te sacamos las dudas. La tasación la hacemos en el local, con la pieza en la mano.",
  },
  {
    question: "¿Cómo sé si es oro de 18 kt?",
    answer:
      "Fijate si tiene grabado “750” o “18K”, casi siempre en la parte de adentro o en el cierre. Si no lo encontrás, consultanos.",
  },
];

function GoldPurchase() {
  return (
    <main className="gold">
      {/* PORTADA */}
      <div className="gold-container gold-cover">
        <picture>
          <source
            media="(max-width: 760px)"
            srcSet="/optimized/banners/oro-rojo-celular.webp"
          />
          <img
            src="/optimized/banners/oro-rojo.webp"
            alt="Anillo dorado con una piedra, sobre fondo rojo"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      {/* APERTURA */}
      <section className="gold-container gold-intro" aria-labelledby="gold-title">
        <h1 id="gold-title">Compramos tu oro de 18&nbsp;kt</h1>

        <div>
          <p>
            Lo tasamos en el local, con vos presente, y te pagamos en el
            momento, en efectivo.
          </p>

          <a
            className="gold-link"
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por mi oro
          </a>
        </div>
      </section>

      {/* PIEZAS */}
      <section
        className="gold-container gold-section"
        aria-labelledby="gold-pieces-title"
      >
        <div className="gold-pieces__head">
          <h2 id="gold-pieces-title">¿Qué querés vender?</h2>
          <p>Tocá una opción y escribinos por WhatsApp.</p>
        </div>

        <div className="gold-pieces">
          {pieces.map((piece) => (
            <a
              key={piece.name}
              className="gold-piece"
              href={whatsappLink(piece.message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={piece.image}
                alt={piece.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="gold-piece__name">{piece.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* CÓMO ES LA VENTA */}
      <section
        className="gold-container gold-section"
        aria-labelledby="gold-steps-title"
      >
        <h2 id="gold-steps-title">Cómo es la venta</h2>

        <ol className="gold-steps">
          {steps.map((step) => (
            <li key={step.name}>
              <h3>{step.name}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* PREGUNTAS */}
      <section
        className="gold-container gold-section gold-questions"
        aria-labelledby="gold-questions-title"
      >
        <h2 id="gold-questions-title">Antes de venir</h2>

        <div className="gold-questions__list">
          {questions.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LOCAL */}
      <section
        className="gold-container gold-section gold-store"
        aria-labelledby="gold-store-title"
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

        <div className="gold-store__data">
          <h2 id="gold-store-title">Traé tu oro al local</h2>

          <div>
            <p className="gold-store__address">
              Av.&nbsp;Manuel&nbsp;Belgrano&nbsp;616, Río&nbsp;Grande
            </p>

            <p>
              Lunes a sábados
              <br />
              10:00 a 13:00 y 16:00 a 20:30&nbsp;hs
            </p>

            <div className="gold-store__actions">
              <a
                className="gold-link gold-link--ghost"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar
              </a>

              <a
                className="gold-text-link"
                href={CONTACT_URL}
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

export default GoldPurchase;
