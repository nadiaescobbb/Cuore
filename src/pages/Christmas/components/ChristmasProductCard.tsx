import { memo, useState } from "react";
import type { ChristmasProduct } from "../christmasInventory";
import { productWhatsappLink } from "../christmasContact";

interface ChristmasProductCardProps {
  product: ChristmasProduct;
  isFeatured: boolean;
  isPriority: boolean;
}

function ChristmasProductCard({ product, isFeatured, isPriority }: ChristmasProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <li className={`christmas-product${isFeatured ? " christmas-product--featured" : ""}`}>
      <a
        className="christmas-product__link"
        href={productWhatsappLink(product)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Consultar por WhatsApp: ${product.label}, código ${product.code}`}
      >
        <span className="christmas-product__media">
          {imageFailed ? (
            <span className="christmas-product__missing" role="img" aria-label={product.alt}>
              No encontramos la fotografía de este producto.
            </span>
          ) : (
            <img
              src={product.image}
              alt={product.alt}
              loading={isPriority ? "eager" : "lazy"}
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          )}
        </span>

        <span className="christmas-product__info">
          <span className="christmas-product__name">{product.label}</span>
          <span className="christmas-product__code">Cód. {product.code}</span>
          <span className="christmas-product__cta">Consultar</span>
        </span>
      </a>
    </li>
  );
}

export default memo(ChristmasProductCard);
