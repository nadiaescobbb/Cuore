import type { ChristmasProduct } from "./christmasInventory";

const WHATSAPP_NUMBER = "5492964557378";

export const STORE_ADDRESS = "Av. Manuel Belgrano 616";
export const STORE_CITY = "Río Grande, Tierra del Fuego";

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Av.+Manuel+Belgrano+616%2C+R%C3%ADo+Grande%2C+Tierra+del+Fuego";

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const GENERAL_WHATSAPP_URL = whatsappLink(
  "Hola Cuore, quiero consultar por la mercadería de Navidad.",
);

export const productWhatsappLink = (product: ChristmasProduct) =>
  whatsappLink(`Hola Cuore, quiero consultar por ${product.label}, código ${product.code}.`);
