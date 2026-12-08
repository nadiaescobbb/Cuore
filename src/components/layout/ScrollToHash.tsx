
import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!hash) {
      if (navigationType !== "POP") {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
      return;
    }

    const targetId = decodeURIComponent(hash.slice(1));

    // Espera a que React renderice la página de destino.
    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (!target) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        return;
      }

      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });
  }, [pathname, hash, key, navigationType]);

  return null;
}