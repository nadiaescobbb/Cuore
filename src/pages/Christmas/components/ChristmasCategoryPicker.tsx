import type {
  ChristmasCategory,
  ChristmasCategoryDefinition,
} from "../christmasInventory";

interface ChristmasCategoryPickerProps {
  categories: ChristmasCategoryDefinition[];
  activeCategory: ChristmasCategory;
  onSelect: (category: ChristmasCategory) => void;
}

/** Las categorías siempre a la vista, con foto, también en celular. */
export default function ChristmasCategoryPicker({
  categories,
  activeCategory,
  onSelect,
}: ChristmasCategoryPickerProps) {
  return (
    <div
      className="christmas-categories"
      role="group"
      aria-label="Elegir categoría de Navidad"
    >
      {categories.map((category) => {
        const isActive = category.id === activeCategory;

        return (
          <button
            key={category.id}
            type="button"
            className={`christmas-category${isActive ? " is-active" : ""}`}
            aria-pressed={isActive}
            onClick={() => onSelect(category.id)}
          >
            <img
              src={category.thumbnail.replace(
                "/navidad-cuore/",
                "/navidad-cuore/thumbs/",
              )}
              alt=""
              width={320}
              height={320}
              decoding="async"
            />
            <span>{category.shortLabel ?? category.label}</span>
          </button>
        );
      })}
    </div>
  );
}
