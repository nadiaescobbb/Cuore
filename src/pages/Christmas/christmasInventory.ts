export type ChristmasCategory =
  | "pesebres"
  | "arboles"
  | "papa-noel"
  | "adornos"
  | "decoracion";

export interface ChristmasProduct {
  id: string;
  code: string;
  image: string;
  category: ChristmasCategory;
  label: string;
  brand?: string;
  alt: string;
}

export interface ChristmasCategoryDefinition {
  id: ChristmasCategory;
  label: string;
  /** Nombre corto para el selector, si el completo es muy largo. */
  shortLabel?: string;
  /** Cómo sigue el botón "Ver más". */
  unit: string;
  /** Foto de un producto de la categoría usada como miniatura en el selector. */
  thumbnail: string;
}

const productImage = (code: string) => `/navidad-cuore/${code}.webp`;

export const christmasCategoryDefinitions: ChristmasCategoryDefinition[] = [
  { id: "pesebres", label: "Pesebres", unit: "pesebres", thumbnail: productImage("030-492860") },
  { id: "arboles", label: "Árboles", unit: "árboles", thumbnail: productImage("110-0100021") },
  { id: "papa-noel", label: "Papá Noel", unit: "modelos", thumbnail: productImage("160-4503737B") },
  { id: "adornos", label: "Adornos", unit: "adornos", thumbnail: productImage("130-2502228") },
  {
    id: "decoracion",
    label: "Decoración para la casa",
    shortLabel: "Decoración",
    unit: "productos",
    thumbnail: productImage("065-292099"),
  },
];

type CatalogEntry = readonly [code: string, label: string, brand?: string];

// Catálogo definido por Cuore: código REF, nombre y marca (si tiene).
// Los nombres no llevan el material (resina, cerámica, vidrio, metal, etc.).
const catalog: Record<ChristmasCategory, CatalogEntry[]> = {
  pesebres: [
    ["024-494303MA", "Pesebre tradicional, 15 piezas", "Santini"],
    ["025-495683", "Pesebre tradicional, 11 piezas", "Santini"],
    ["025-495906", "Pesebre con camellos, 11 piezas", "Santini"],
    ["026-490383", "Pesebre, 11 piezas", "Santini"],
    ["026-490385", "Pesebre, 11 piezas", "Santini"],
    ["030-492728", "Pesebre, 11 piezas", "Santini"],
    ["030-492860", "Santa Familia con estrella"],
    ["100-4900623", "Pesebre, 10 piezas, bordó", "Santini"],
    ["100-4900717", "Pesebre, 10 piezas, plateado y dorado", "Santini"],
    ["100-4900718", "Pesebre, 10 piezas, azul y plateado", "Santini"],
    ["100-4900720", "Pesebre, 10 piezas, plateado", "Santini"],
    ["100-4900724", "Pesebre, 10 piezas, azul y plateado", "Santini"],
    ["100-4900726", "Pesebre, 10 piezas, plateado", "Santini"],
    ["201-0100262", "Pesebre, 6 piezas, dorado", "Santini"],
  ],
  arboles: [
    ["110-0100017", "Árbol de Navidad nevado frondoso"],
    ["110-0100018", "Árbol de Navidad"],
    ["110-0100019", "Árbol de Navidad nevado"],
    ["110-0100021", "Árbol de Navidad con piñas y bayas"],
    ["110-0100046", "Árbol de Navidad nevado de mesa"],
    ["110-0100061", "Árbol de Navidad nevado estilizado"],
    ["110-0100063", "Árbol de Navidad verde con puntas nevadas"],
    ["110-0100064", "Árbol de Navidad nevado estilizado"],
    ["110-0100192", "Árbol de Navidad verde frondoso"],
    ["110-0100271", "Árbol de Navidad verde tradicional"],
    ["110-0100272", "Árbol de Navidad verde escarchado"],
    ["110-1400291", "Árbol de Navidad verde con bayas rojas"],
  ],
  "papa-noel": [
    ["150-1500071", "Papá Noel con saxofón"],
    ["160-4503479", "Papá Noel dorado"],
    ["160-4503484", "Papá Noel dorado con bolsa de regalos"],
    ["160-4503486", "Papá Noel dorado sentado"],
    ["160-4503504B", "Papá Noel dorado y blanco con regalos"],
    ["160-4503737B", "Papá Noel rojo con bolsa de regalos"],
    ["160-7001215", "Papá Noel con abrigo rojo y regalos"],
    ["160-7001230", "Papá Noel con bastón y chaleco"],
    ["160-7001234", "Papá Noel con bastón y regalo"],
    ["160-7001243", "Papá Noel con bolsa y regalo"],
    ["200-6700123", "Papá Noel con árbol"],
    ["200-6700145B", "Casita navideña con Papá Noel"],
    ["200-6700153", "Papá Noel con bolsa"],
  ],
  adornos: [
    ["100-0400349", "Reno"],
    ["100-0400460", "Reno con montura roja"],
    ["100-0400461", "Reno con montura roja"],
    ["110-1400289", "Guirnalda nevada"],
    ["110-1400299", "Guirnalda verde con bayas y piñas"],
    ["130-0200045", "Estrella plateada para punta de árbol"],
    ["130-0700875", "Farol rojo con escarcha y piñas"],
    ["130-0700922", "Colgante copo de nieve"],
    ["130-1900374", "Copo de nieve plateado"],
    ["130-1900377", "Copo de nieve dorado"],
    ["130-2501286", "Esfera transparente con copos de nieve y luz LED"],
    ["130-2501287", "Esfera transparente con casita y pinos"],
    ["130-2502108", "Esferas rojas y doradas en tubo"],
    ["130-2502228", "Esfera roja con escarcha"],
    ["130-2502229", "Esfera dorada con escarcha"],
    ["130-2502294", "Esferas rojas escocesas, caja de 4"],
    ["130-2502312", "Esferas doradas surtidas en tubo"],
    ["130-2502507", "Esferas transparentes con confeti dorado, caja de 6"],
    ["130-2502510", "Esferas transparentes con detalles dorados, tubo de 3"],
    ["130-2502547", "Esferas rojas escocesas, caja de 6"],
    ["130-9501554", "Esferas rojas mate y brillantes"],
    ["130-9502724", "Esferas surtidas rojas, verdes y doradas, caja de 4"],
    ["140-0500644", "Reno dorado texturado"],
    ["140-2200439", "Rama de hojas doradas"],
    ["140-2200534", "Rama con bayas rojas y hojas doradas"],
    ["140-2200581", "Rama de hojas plateadas"],
    ["140-2500930", "Rama de pino con bayas rojas y piña"],
    ["140-3000017", "Rama de pino con bayas rojas"],
    ["140-3000029", "Rama de bayas rojas"],
    ["140-4700563", "Reno dorado con brillos"],
    ["140-4700571", "Reno dorado con brillos"],
    ["140-5201201", "Flor de Navidad roja con escarcha"],
    ["140-5201204", "Flor de Navidad bordó con detalles dorados"],
    ["140-5201729", "Rama de pino con bayas rojas y piña"],
    ["140-5201735", "Rama con manzana roja y bayas"],
    ["140-5702307", "Guirnalda con flores de Navidad y piñas"],
    ["140-5702317", "Corona con flores de Navidad y piñas"],
    ["140-5702326", "Flor de Navidad bordó grande"],
    ["140-5702354", "Corona con flores de Navidad y bayas blancas"],
    ["140-5702355", "Guirnalda corta con flores de Navidad"],
    ["140-5702690", "Corona de esferas doradas"],
    ["140-5702835", "Rama con bayas, piñas y esfera roja"],
    ["160-4503780", "Bota navideña roja"],
    ["200-1000135", "Farol rojo con Papá Noel y nieve"],
    ["200-2000270", "Esferas transparentes con brillos, exhibidor"],
    ["200-2100329B", "Caja de regalo decorativa con lentejuelas"],
    ["200-2500140", "Reno con corona"],
    ["200-2500141", "Reno echado con corona"],
    ["200-4300043", "Farol de calle rojo"],
    ["200-4300074", "Bola de nieve con Papá Noel"],
    ["200-4300099", "Farol de calle rojo con esfera"],
    ["200-4300115B", "Buzón de Papá Noel con escena nevada"],
    ["200-9100027", "Cilindro ámbar con luces"],
    ["200-9100068B", "Vela LED blanca"],
    ["200-9100297", "Vela LED roja"],
    ["200-9100305", "Portavela ámbar"],
    ["200-9600152", "Vela navideña"],
    ["201-0900122", "Campana roja con bayas y piñas"],
    ["201-3500118", "Flor de Navidad roja con borde dorado"],
    ["201-3500169", "Rama dorada con bayas rojas"],
    ["201-4600045", "Cartel Polo Norte"],
    ["201-4600147", "Trineo con renos"],
    ["201-6100019", "Canasto bicolor"],
    ["201-9500067", "Casita navideña “Gift Shop”"],
    ["202-1800007", "Campana roja con árboles"],
    ["202-5600024", "Ángeles para colgar, exhibidor"],
  ],
  decoracion: [
    ["046-475543", "Individuales navideños estampados"],
    ["065-292099", "Copas rojas, set de 4"],
    ["068-299706", "Copa de champagne con filete dorado"],
    ["160-4502141", "Camino de mesa rojo con detalles dorados"],
    ["170-2500274", "Mantel rojo bordado con flores de Navidad"],
    ["170-2500902", "Camino de mesa blanco con árbol bordado"],
    ["170-2701153", "Camino de mesa rojo bordado"],
    ["170-2800185", "Almohadón rulo con Papá Noel y trineo"],
    ["180-0300050", "Sacacorchos y destapador con imán"],
    ["180-0500067", "Individual plateado calado con hojas"],
    ["180-0500068", "Individual dorado calado con hojas"],
    ["180-0500070", "Individual redondo rojo"],
    ["180-0500071", "Individual redondo plateado"],
    ["180-0500140", "Individual rosado calado con hojas"],
    ["180-0500142", "Individual dorado con hojas"],
    ["180-0500143", "Camino de mesa dorado con hojas"],
    ["180-2000050", "Cazuelas con tabla y Papá Noel"],
    ["180-3100107", "Bandeja con Papá Noel"],
    ["200-2100065", "Conos de luz dorados, set de 3"],
    ["200-5800323", "Florero craquelado"],
    ["410-070014", "Canastos azul y blanco, set de 3"],
    ["412-364201", "Florero marmolado"],
    ["415-652037", "Vela aromática en frasco"],
    ["420-105387", "Bandeja rectangular con arcos"],
    ["424-100013", "Alfombra redonda"],
    ["424-100048", "Alfombra rectangular"],
    ["441-667334", "Mesas auxiliares doradas, set de 2"],
    ["448-2820001", "Bandejas redondas azules, set de 2"],
    ["448-2820003", "Bandejas redondas marmoladas, set de 2"],
    ["449-286229", "Macetas negras con patas, set de 3"],
    ["449-337263", "Cuadros abstractos, set de 2"],
    ["449-497618", "Farol negro"],
    ["449-497619", "Farol negro"],
    ["449-8410120", "Mesa auxiliar dorada"],
    ["454-4300004", "Estantería"],
    ["454-5400006", "Faroles, set de 2"],
    ["531-57197", "Farol plateado"],
    ["531-57198", "Farol dorado"],
    ["532-52013", "Mesa ratona"],
  ],
};

export const christmasInventory: ChristmasProduct[] =
  christmasCategoryDefinitions.flatMap(({ id: category }) =>
    catalog[category].map(([code, label, brand]) => ({
      id: code.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      code,
      image: productImage(code),
      category,
      label,
      brand,
      alt: `${label}, código ${code}`,
    })),
  );
