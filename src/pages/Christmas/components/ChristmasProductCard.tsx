import { memo, useState } from "react";
import type { ChristmasProduct } from "../christmasInventory";
import { productWhatsappLink } from "../christmasContact";

interface ChristmasProductCardProps {
  product: ChristmasProduct;
}

function ChristmasProductCard({ product }: ChristmasProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <li>
      <a
        className="christmas-product"
        href={productWhatsappLink(product)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Consultar por WhatsApp: ${product.label}, código ${product.code}`}
      >
        <span className="christmas-product__media">
          {imageFailed ? (
            <span className="christmas-product__missing">
              Foto no disponible
            </span>
          ) : (
            <img
              src={product.image}
              alt={product.alt}
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          )}
        </span>

        <span className="christmas-product__name">{product.label}</span>
        <span className="christmas-product__detail">
          {product.brand}
          {product.brand && (
            <span className="christmas-product__dot"> · </span>
          )}
          <span className="christmas-product__code">Cód. {product.code}</span>
        </span>
        <span className="christmas-product__action">Consultar</span>
      </a>
    </li>
  );
}

export default memo(ChristmasProductCard);
