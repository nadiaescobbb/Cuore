import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const metadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Cuore — Joyería y Relojería en Río Grande",
    description:
      "Joyería y relojería en Río Grande, Tierra del Fuego. Más de 40 años de trayectoria, alianzas a medida, taller propio y atención personalizada.",
  },
  "/joyeria": {
    title: "Joyería — Cuore",
    description:
      "Joyas, alianzas y piezas en plata 925 y oro 18 kt. Consultá disponibilidad y medidas en Cuore, Río Grande.",
  },
  "/relojeria": {
    title: "Relojería — Cuore",
    description:
      "Relojes Casio y de otras marcas, además de servicio técnico propio en Río Grande.",
  },
  "/taller": {
    title: "Taller propio — Cuore",
    description:
      "Fabricación de alianzas a medida y reparación de joyas y relojes en el taller propio de Cuore.",
  },
  "/navidad": {
    title: "Navidad — Cuore",
    description:
      "Pesebres, árboles, Papá Noel y decoración navideña en Cuore, Río Grande. Consultá por WhatsApp o visitanos en Av. Belgrano 616.",
  },
  "/compramos-oro": {
    title: "Compramos oro — Cuore",
    description:
      "Tasación y compra de oro con atención presencial en Av. Belgrano 616, Río Grande.",
  },
};

export default function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const pageMetadata = metadata[pathname] ?? {
      title: "Página no encontrada — Cuore",
      description: "La página solicitada no existe.",
    };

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
  }, [pathname]);

  return null;
}
