
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./Header.css";

const leftNavigation = [
  { label: "Joyería", path: "/joyeria" },
  { label: "Relojería", path: "/relojeria" },
  { label: "Taller", path: "/taller" },
];

const rightNavigation = [
  { label: "Compramos oro", path: "/compramos-oro" },
  { label: "Navidad", path: "/navidad" },
];

const mobileNavigation = [
  ...leftNavigation,
  ...rightNavigation,
  { label: "Dónde estamos", path: "/#ubicacion" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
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
          >
            <img
              src="/cuorelogorojoo.png"
              alt="Cuore Joyería y Relojería"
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
            onClick={closeMenu}
          >
            <img
              src="/cuorelogorojoo.png"
              alt="Cuore Joyería y Relojería"
            />
          </Link>

          <span className="mobile-header-spacer" aria-hidden="true" />
        </div>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <button
            type="button"
            className="mobile-menu-backdrop"
            aria-label="Cerrar menú"
            onClick={closeMenu}
          />

          <nav
            id="mobile-menu"
            className="mobile-menu-panel"
            aria-label="Navegación móvil"
          >
            <div className="mobile-menu-links">
              {mobileNavigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={
                    item.path === "/#ubicacion"
                      ? "mobile-menu-link location-link"
                      : "mobile-menu-link"
                  }
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>

            <div className="mobile-menu-footer">
              <span>JOYERÍA · RELOJERÍA</span>
              <span>RÍO GRANDE, TIERRA DEL FUEGO</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}