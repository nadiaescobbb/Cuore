
import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">404</span>

        <h1>Esta página no está disponible.</h1>

        <p>
          Es posible que la dirección haya cambiado o que la página
          ya no exista.
        </p>

        <Link to="/" className="not-found-link">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}