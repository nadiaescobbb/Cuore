import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type {
  ChristmasCategory,
  ChristmasCategoryDefinition,
} from "../christmasInventory";

interface ChristmasCategoryPickerProps {
  categories: ChristmasCategoryDefinition[];
  activeCategory: ChristmasCategory;
  onSelect: (category: ChristmasCategory) => void;
}

/**
 * Escritorio: fila de botones con miniatura.
 * Celular: un botón que despliega la lista de categorías.
 * El CSS muestra una u otra según el ancho.
 */
export default function ChristmasCategoryPicker({
  categories,
  activeCategory,
  onSelect,
}: ChristmasCategoryPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const labelId = useId();

  const active = categories.find((category) => category.id === activeCategory) ?? categories[0];

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selectFromList = (category: ChristmasCategory) => {
    onSelect(category);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <div className="christmas-container christmas-tabs" role="group" aria-label="Categorías de Navidad">
        {categories.map((category) => {
          const isActive = category.id === activeCategory;
          return (
            <button
              key={category.id}
              type="button"
              className={`christmas-tabs__item${isActive ? " is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => onSelect(category.id)}
            >
              <img src={category.thumbnail} alt="" loading="lazy" decoding="async" />
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="christmas-container christmas-select" ref={containerRef}>
        <span className="christmas-select__label" id={labelId}>
          Categoría
        </span>
        <button
          ref={triggerRef}
          type="button"
          className="christmas-select__trigger"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-describedby={labelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <img src={active.thumbnail} alt="" loading="lazy" decoding="async" />
          <span>{active.label}</span>
          <ChevronDown
            className={`christmas-select__chevron${isOpen ? " is-open" : ""}`}
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>

        <ul className="christmas-select__list" id={listId} hidden={!isOpen}>
          {categories.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <li key={category.id}>
                <button
                  type="button"
                  className={`christmas-select__option${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => selectFromList(category.id)}
                >
                  <img src={category.thumbnail} alt="" loading="lazy" decoding="async" />
                  {category.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
