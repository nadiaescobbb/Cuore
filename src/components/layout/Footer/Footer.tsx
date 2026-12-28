import { Link } from "react-router-dom";
import { isChristmasSeason } from "../../../pages/Christmas/christmasSeason";
import "./Footer.css";

const navigation = [
  { label: "Joyería", path: "/joyeria" },
  { label: "Relojería", path: "/relojeria" },
  { label: "Taller", path: "/taller" },
  { label: "Compramos oro", path: "/compramos-oro" },
  ...(isChristmasSeason ? [{ label: "Navidad", path: "/navidad" }] : []),
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" aria-label="Cuore - Inicio" className="footer-logo">
            <img
              src="/cuore-logotipo.webp"
              alt="Cuore Joyería y Relojería"
              width={213}
              height={180}
              loading="lazy"
            />
          </Link>

          <p>
            Joyería y relojería con más de 40 años de trayectoria en Río
            Grande.
          </p>
        </div>

        <div className="footer-column">
          <h2>Páginas</h2>

          <nav aria-label="Navegación del pie de página">
            {navigation.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-column">
          <h2>Local</h2>

          <address>
            <p>Av. Manuel Belgrano 616</p>
            <p>Río Grande, Tierra del Fuego</p>
          </address>

          <p>
            Lunes a sábados
            <br />
            10:00 a 13:00 y 16:00 a 20:30&nbsp;hs
          </p>

          <a
            href="https://www.instagram.com/cuorejoyeria_/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://wa.me/5492964557378"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Cuore Joyería y Relojería</span>
        <a
          href="https://www.heytrama.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sitio web: heytrama
        </a>
      </div>
    </footer>
  );
}
