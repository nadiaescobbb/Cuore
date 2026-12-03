export type ChristmasCategory =
  | "pesebres"
  | "arboles"
  | "papa-noel"
  | "adornos"
  | "decoracion"
  | "sin-clasificar";

export interface ChristmasProduct {
  id: string;
  code: string;
  image: string;
  category: ChristmasCategory;
  label: string;
  alt: string;
}

export interface ChristmasCategoryDefinition {
  id: Exclude<ChristmasCategory, "sin-clasificar">;
  label: string;
}

export const christmasCategoryDefinitions: ChristmasCategoryDefinition[] = [
  { id: "pesebres", label: "Pesebres" },
  { id: "arboles", label: "Árboles" },
  { id: "papa-noel", label: "Papá Noel" },
  { id: "adornos", label: "Adornos" },
  { id: "decoracion", label: "Decoración para la casa" },
];

const inventoryFileNames = `
024-494303MA.jpg
025-495683.jpg
025-495906.jpg
026-490383.jpg
026-490385.jpg
030-492728.jpg
030-492860.jpg
046-475543.jpg
065-292099.jpg
068-299706.jpg
100-0400349.jpg
100-0400460.jpg
100-0400461.jpg
100-4900623.jpg
100-4900717.jpg
100-4900718.jpg
100-4900720.jpg
100-4900724.jpg
100-4900726.jpg
110-0100017.jpg
110-0100018.jpg
110-0100019.jpg
110-0100021.jpg
110-0100046.jpg
110-0100061.jpg
110-0100063.jpg
110-0100064.jpg
110-0100192.jpg
110-0100271.jpg
110-0100272.jpg
110-1400289.jpg
110-1400291.jpg
110-1400299.jpg
130-0200045.jpg
130-0700875.jpg
130-0700922.jpg
130-1900374.jpg
130-1900377.jpg
130-2501286.jpg
130-2501287.jpg
130-2502108.jpg
130-2502228.jpg
130-2502229.jpg
130-2502294.jpg
130-2502312.jpg
130-2502507.jpg
130-2502510.jpg
130-2502547.jpg
130-9501554.jpg
130-9502724.jpg
140-0500644.jpg
140-2200439.jpg
140-2200534.jpg
140-2200581.jpg
140-2500930.jpg
140-3000017.jpg
140-3000029.jpg
140-4700563.jpg
140-4700571.jpg
140-5201201.jpg
140-5201204.jpg
140-5201729.jpg
140-5201735.jpg
140-5702307.jpg
140-5702317.jpg
140-5702326.jpg
140-5702354.jpg
140-5702355.jpg
140-5702690.jpg
140-5702835.jpg
150-1500071.jpg
160-4502141.jpg
160-4503479.jpg
160-4503484.jpg
160-4503486.jpg
160-4503504B.jpg
160-4503737B.jpg
160-4503780.jpg
160-7001215.jpg
160-7001230.jpg
160-7001234.jpg
160-7001243.jpg
170-2500274.jpg
170-2500902.jpg
170-2701153.jpg
170-2800185.jpg
180-0300050.jpg
180-0500067.jpg
180-0500068.jpg
180-0500070.jpg
180-0500071.jpg
180-0500140.jpg
180-0500142.jpg
180-0500143.jpg
180-2000050.jpg
180-2000051.jpg
180-2200306.jpg
180-3100107.jpg
180-4700009.jpg
180-4700049.jpg
200-1000135.jpg
200-2000270.jpg
200-2100065.jpg
200-2100329B.jpg
200-2100462.jpg
200-2500140.jpg
200-2500141.jpg
200-3700024B.jpg
200-4200249.jpg
200-4300029.jpg
200-4300043.jpg
200-4300074.jpg
200-4300075.jpg
200-4300099.jpg
200-4300115B.jpg
200-5800323.jpg
200-6700123.jpg
200-6700132.jpg
200-6700145B.jpg
200-6700153.jpg
200-9100027.jpg
200-9100067B.jpg
200-9100068B.jpg
200-9100297.jpg
200-9100298.jpg
200-9100305.jpg
200-9600152.jpg
200-9600161.jpg
200-9900013_1.jpg
200-9900024_1.jpg
201-0100262.jpg
201-0900122.jpg
201-3500118.jpg
201-3500169.jpg
201-4600045.jpg
201-4600147.jpg
201-5400018.jpg
201-6100019.jpg
201-7800105B.jpg
201-8900615.jpg
201-9500067.jpg
202-1800007.jpg
202-2000001.jpg
202-2100003.jpg
202-5600024.jpg
410-070014.jpg
412-364201.jpg
415-652037.jpg
415-652117.jpg
415-690008.jpg
420-105387.jpg
424-100013.jpg
424-100048.jpg
441-667334.jpg
448-2214400.jpg
448-2214401.jpg
448-2820001.jpg
448-2820003.jpg
448-5714856.jpg
449-286229.jpg
449-337263.jpg
449-497618.jpg
449-497619.jpg
449-8410120.jpg
454-4300004.jpg
454-5400006.jpg
531-42267.jpg
531-57197.jpg
531-57198.jpg
532-52013.jpg
541-432929.jpg
541-620001.jpg
541-620083.jpg
542-640030.jpg
592-1434465.jpg
`
  .trim()
  .split("\n");

const categoryForCode = (code: string): ChristmasCategory => {
  if (
    /^(024|025|026|030)-/.test(code) ||
    ["100-4900623", "130-2501286", "201-0100262"].includes(code)
  ) {
    return "pesebres";
  }

  if (/^110-010|^110-140|^200-2100065/.test(code)) {
    return "arboles";
  }

  if (
    code === "150-1500071" ||
    /^160-450|^160-700/.test(code) ||
    ["200-4300029", "200-4300043", "200-6700123"].includes(code)
  ) {
    return "papa-noel";
  }

  if (/^(410|412|415|420|424|441|448|449|454|531|532|541|542|592)-/.test(code)) {
    return "decoracion";
  }

  return "adornos";
};

export const christmasInventory: ChristmasProduct[] = inventoryFileNames.map(
  (fileName) => {
    const code = fileName.replace(/\.jpg$/i, "");
    const safeId = code.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    return {
      id: safeId,
      code,
      image: `/navidad-cuore/${fileName}`,
      category: categoryForCode(code),
      label: "Producto navideño",
      alt: `Producto navideño, código ${code}`,
    };
  },
);
