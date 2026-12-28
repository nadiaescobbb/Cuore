import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { isChristmasSeason } from "../../../pages/Christmas/christmasSeason";
import "./Header.css";

const leftNavigation = [
  { label: "Joyería", path: "/joyeria" },
  { label: "Relojería", path: "/relojeria" },
  { label: "Taller", path: "/taller" },
];

const rightNavigation = [
  { label: "Compramos oro", path: "/compramos-oro" },
  ...(isChristmasSeason ? [{ label: "Navidad", path: "/navidad" }] : []),
];

const mobileNavigation = [...leftNavigation, ...rightNavigation];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menuToggle = menuToggleRef.current;

    document.body.style.overflow = "hidden";
    menuPanelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuPanelRef.current) return;

      const focusableElements = Array.from(
        menuPanelRef.current.querySelectorAll<HTMLElement>("a, button"),
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuToggle?.focus();
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <nav
          className="desktop-navigation"
          aria-label="Navegación principal"
        >
          <div className="navigation-group navigation-left">
            {leftNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "header-link is-active" : "header-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <Link
            to="/"
            className="header-logo"
            aria-label="Cuore - Inicio"
            onClick={scrollToTop}
          >
            <img
              src="/cuore-logotipo.webp"
              alt="Cuore Joyería y Relojería"
              width={213}
              height={180}
            />
          </Link>

          <div className="navigation-group navigation-right">
            {rightNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "header-link is-active" : "header-link"
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link to="/#ubicacion" className="header-link">
              Dónde estamos
            </Link>
          </div>
        </nav>

        <div className="mobile-navigation">
          <button
            type="button"
            className="menu-toggle"
            ref={menuToggleRef}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <Link
            to="/"
            className="mobile-header-logo"
            aria-label="Cuore - Inicio"
            onClick={() => {
              closeMenu();
              scrollToTop();
            }}
          >
            <img
              src="/cuore-logotipo.webp"
              alt="Cuore Joyería y Relojería"
              width={213}
              height={180}
            />
          </Link>

          <span className="mobile-header-spacer" aria-hidden="true" />
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="mobile-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <button
            type="button"
            className="mobile-menu-backdrop"
            aria-label="Cerrar menú"
            tabIndex={-1}
            onClick={closeMenu}
          />

          <nav
            id="mobile-menu"
            className="mobile-menu-panel"
            ref={menuPanelRef}
            aria-label="Navegación móvil"
          >
            <div className="mobile-menu-links">
              {mobileNavigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive ? "mobile-menu-link is-active" : "mobile-menu-link"
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <Link
                to="/#ubicacion"
                onClick={closeMenu}
                className="mobile-menu-link"
              >
                Dónde estamos
              </Link>
            </div>

            <div className="mobile-menu-footer">
              <p>Av. Manuel Belgrano 616</p>
              <p>Río Grande, Tierra del Fuego</p>

              <a
                href="https://wa.me/5492964557378"
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
