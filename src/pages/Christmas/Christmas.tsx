import { X } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import "./Christmas.css";
import {
  christmasCategoryDefinitions,
  christmasInventory,
  type ChristmasProduct,
} from "./christmasInventory";

const WHATSAPP_NUMBER = "5492964557378";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Av.+Manuel+Belgrano+616%2C+R%C3%ADo+Grande%2C+Tierra+del+Fuego";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const productMessage = (product: ChristmasProduct) =>
  `Hola Cuore, quiero consultar por ${product.label}, código ${product.code}.`;

function ProductItem({
  product,
  onOpen,
  isPriority,
}: {
  product: ChristmasProduct;
  onOpen: (product: ChristmasProduct, trigger: HTMLButtonElement) => void;
  isPriority: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className={`christmas-product christmas-product--${product.category}`}>
      <button
        className="christmas-product__trigger"
        type="button"
        onClick={(event) => onOpen(product, event.currentTarget)}
        aria-label={`Ver ${product.label}, código ${product.code}`}
      >
        <span className="christmas-product__media">
          {!imageFailed ? (
            <img
              src={product.image}
              alt={product.alt}
              loading={isPriority ? "eager" : "lazy"}
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <span className="christmas-product__missing" role="img" aria-label={product.alt}>
              No encontramos la fotografía de este producto.
            </span>
          )}
        </span>

        <span className="christmas-product__info">
          <span className="christmas-product__name">{product.label}</span>
          <span className="christmas-product__code">Cód. {product.code}</span>
        </span>
      </button>
    </article>
  );
}

function ProductDialog({
  product,
  dialogRef,
  onClose,
}: {
  product: ChristmasProduct | null;
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [product]);

  if (!product) return null;

  return (
    <dialog
      ref={dialogRef}
      className="christmas-dialog"
      aria-labelledby="christmas-dialog-title"
      aria-describedby="christmas-dialog-description"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="christmas-dialog__panel">
        <button
          className="christmas-dialog__close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del producto"
        >
          <X aria-hidden="true" />
        </button>

        <div className="christmas-dialog__media">
          {!imageFailed ? (
            <img
              src={product.image}
              alt={product.alt}
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <p className="christmas-dialog__missing">
              No encontramos la fotografía de este producto.
            </p>
          )}
        </div>

        <div className="christmas-dialog__content">
          <h2 id="christmas-dialog-title">{product.label}</h2>
          <p id="christmas-dialog-description" className="christmas-dialog__category">
            {product.category === "decoracion"
              ? "Decoración para la casa"
              : "Producto navideño"}
          </p>
          <p className="christmas-dialog__code">Cód. {product.code}</p>
          <a
            className="christmas-button"
            href={whatsappLink(productMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </dialog>
  );
}

function Christmas() {
  const [selectedProduct, setSelectedProduct] =
    useState<ChristmasProduct | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedProduct && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProduct]);

  const openProduct = (
    product: ChristmasProduct,
    trigger: HTMLButtonElement,
  ) => {
    triggerRef.current = trigger;
    setSelectedProduct(product);
  };

  const closeProduct = () => {
    dialogRef.current?.close();
    setSelectedProduct(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <main className="christmas">
      <section className="christmas-intro" aria-labelledby="christmas-title">
        <div className="christmas-container christmas-intro__inner">
          <div className="christmas-intro__copy">
            <h1 id="christmas-title">Navidad en Cuore</h1>
            <p>
              Este año trajimos pesebres, árboles, Papá Noel y adornos para la
              casa. Vení a verlos al local o escribinos por WhatsApp y te
              decimos qué hay.
            </p>
            <p className="christmas-intro__history">Más de 40 años en el rubro.</p>
            <div className="christmas-intro__actions">
              <a className="christmas-button christmas-button--light" href="#productos">
                Ver productos
              </a>
              <a
                className="christmas-intro__whatsapp"
                href={whatsappLink("Hola Cuore, quiero consultar por la mercadería de Navidad.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          <div className="christmas-intro__media">
            <img
              src="/navidad-portada.jpg"
              alt="Papá Noel con regalos de Navidad en Cuore"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <nav className="christmas-category-nav" aria-label="Categorías de Navidad">
        <div className="christmas-container christmas-category-nav__inner">
          {christmasCategoryDefinitions.map((category) => (
            <a key={category.id} href={`#${category.id}`}>
              {category.label}
            </a>
          ))}
        </div>
      </nav>

      <section
        className="christmas-catalog christmas-container"
        id="productos"
        aria-labelledby="christmas-catalog-title"
      >
        <div className="christmas-catalog__heading">
          <h2 id="christmas-catalog-title">Lo que trajimos esta temporada</h2>
          <p>{christmasInventory.length} productos para consultar por código.</p>
        </div>

        {christmasCategoryDefinitions.map((category, categoryIndex) => {
          const products = christmasInventory.filter(
            (product) => product.category === category.id,
          );

          if (products.length === 0) return null;

          return (
            <section
              className={`christmas-category christmas-category--${category.id}`}
              id={category.id}
              key={category.id}
              aria-labelledby={`${category.id}-title`}
            >
              <div className="christmas-category__heading">
                <h3 id={`${category.id}-title`}>{category.label}</h3>
                <span>{products.length} productos</span>
              </div>

              <div className="christmas-products">
                {products.map((product, productIndex) => (
                  <ProductItem
                    key={product.id}
                    product={product}
                    onOpen={openProduct}
                    isPriority={categoryIndex === 0 && productIndex < 4}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </section>

      <section className="christmas-store" aria-labelledby="christmas-store-title">
        <div className="christmas-store__media">
          <img
            src="/hero.webp"
            alt="Frente del local de Cuore en Av. Manuel Belgrano 616, Río Grande"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="christmas-container christmas-store__body">
          <div>
            <h2 id="christmas-store-title">Vení a verlos al local</h2>
            <p>
              Estamos en Av. Manuel Belgrano 616, Río Grande. Si buscás algo en
              particular, escribinos y te decimos qué hay.
            </p>
          </div>
          <div className="christmas-store__actions">
            <a
              className="christmas-button"
              href={whatsappLink("Hola Cuore, quiero consultar por la mercadería de Navidad.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por WhatsApp
            </a>
            <a className="christmas-store__map" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Cómo llegar
            </a>
          </div>
        </div>
      </section>

      <ProductDialog
        product={selectedProduct}
        dialogRef={dialogRef}
        onClose={closeProduct}
      />
    </main>
  );
}

export default Christmas;
