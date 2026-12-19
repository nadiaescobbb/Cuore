import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const metadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Cuore — Joyería y Relojería en Río Grande",
    description:
      "Joyería y relojería en Río Grande, Tierra del Fuego, con más de 40 años de trayectoria. Taller propio, fabricación de alianzas y compra de oro 18 kt.",
  },
  "/joyeria": {
    title: "Joyería — Cuore",
    description:
      "Anillos, collares, pulseras, aros y alianzas en oro 18 kt, plata 925 y plata con oro. Consultas por WhatsApp.",
  },
  "/relojeria": {
    title: "Relojería — Cuore",
    description:
      "Relojes Casio y de otras marcas, con dos años de garantía. Reparación de relojes en taller propio en Río Grande.",
  },
  "/taller": {
    title: "Taller propio — Cuore",
    description:
      "Fabricación de alianzas y reparación de joyas y relojes en el taller propio de Cuore, en Río Grande.",
  },
  "/navidad": {
    title: "Navidad — Cuore",
    description:
      "Pesebres, árboles, Papá Noel y adornos de Navidad en Cuore, Av. Manuel Belgrano 616, Río Grande. Consultas por WhatsApp.",
  },
  "/compramos-oro": {
    title: "Compramos oro — Cuore",
    description:
      "Compramos oro usado de 18 kt. Tasación presencial y pago en efectivo en Av. Manuel Belgrano 616, Río Grande.",
  },
};

const SITE_URL = "https://www.cuorejoyeriayrelojeria.com";

export default function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const pageMetadata = metadata[pathname] ?? {
      title: "Página no encontrada — Cuore",
      description: "La página solicitada no existe.",
    };

    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = pageMetadata.title;

    let description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content = pageMetadata.description;

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    const ogUpdates: Array<[string, string]> = [
      ["og:title", pageMetadata.title],
      ["og:description", pageMetadata.description],
      ["og:url", canonicalUrl],
    ];

    for (const [property, content] of ogUpdates) {
      let tag = document.querySelector<HTMLMetaElement>(
        `meta[property="${property}"]`,
      );
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.content = content;
    }
  }, [pathname]);

  return null;
}
