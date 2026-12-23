/* Título y descripción de cada página. Los usa el sitio al navegar y también la
   compilación, que genera un archivo por página para los buscadores. */

export const SITE_URL = "https://www.cuorejoyeriayrelojeria.com";

export const pageMetadata: Record<
  string,
  { title: string; description: string }
> = {
  "/": {
    title: "Cuore — Joyería y Relojería en Río Grande",
    description:
      "Joyería y relojería en Río Grande, Tierra del Fuego: anillos, alianzas, relojes Casio, arreglo de joyas y compra de oro 18 kt. Más de 40 años de trayectoria.",
  },
  "/joyeria": {
    title: "Anillos, alianzas y joyas en Río Grande — Cuore",
    description:
      "Anillos de compromiso, alianzas, collares, pulseras y aros en oro 18 kt y plata 925, en Río Grande, Tierra del Fuego. Consultas por WhatsApp.",
  },
  "/relojeria": {
    title: "Relojes Casio en Río Grande — Cuore",
    description:
      "Relojes Casio y de otras marcas, con dos años de garantía. Cambio de pilas, mallas y cristales en el local, en Río Grande, Tierra del Fuego.",
  },
  "/taller": {
    title: "Arreglo de joyas y alianzas en Río Grande — Cuore",
    description:
      "Taller y orfebre propios en Río Grande: fabricación de alianzas, arreglo de joyas, ajustes de medida, soldaduras y pulido, en plata 925 y oro 18 kt.",
  },
  "/navidad": {
    title: "Adornos de Navidad en Río Grande — Cuore",
    description:
      "Adornos, árboles, pesebres y Papá Noel en Cuore, Av. Manuel Belgrano 616, Río Grande, Tierra del Fuego. Consultas por WhatsApp.",
  },
  "/compramos-oro": {
    title: "Compramos oro en Río Grande — Cuore",
    description:
      "Compramos oro usado de 18 kt. Tasación presencial y pago en efectivo en Av. Manuel Belgrano 616, Río Grande, Tierra del Fuego.",
  },
};

export const notFoundMetadata = {
  title: "Página no encontrada — Cuore",
  description: "La página solicitada no existe.",
};
