import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import {
  notFoundMetadata,
  pageMetadata,
  SITE_URL,
} from "./src/components/layout/pageMetadata";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Cambia un dato del HTML y corta la compilación si no lo encuentra. */
function swap(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) {
    throw new Error(`No se encontró ${pattern} en index.html`);
  }
  return html.replace(pattern, (_match, before: string, after: string) =>
    [before, value, after].join(""),
  );
}

function withMetadata(
  html: string,
  { title, description }: { title: string; description: string },
) {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  let page = swap(html, /(<title>)[^<]*(<\/title>)/, t);

  for (const name of ["og:title", "twitter:title"]) {
    page = swap(page, new RegExp(`("${name}"\\s+content=")[^"]*(")`), t);
  }
  for (const name of ["description", "og:description", "twitter:description"]) {
    page = swap(page, new RegExp(`("${name}"\\s+content=")[^"]*(")`), d);
  }

  // La foto del frente solo abre la portada.
  return swap(page, /()<link\s+rel="preload"\s+as="image"[^>]*>\s*()/, "");
}

/**
 * Genera un HTML por página, con su título, descripción y dirección propios,
 * y un 404.html para que Vercel responda con error lo que no existe.
 */
export function pagesForSearch(): Plugin {
  let outDir = "";

  return {
    name: "cuore-pages-for-search",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const home = readFileSync(resolve(outDir, "index.html"), "utf8");

      for (const [path, data] of Object.entries(pageMetadata)) {
        if (path === "/") continue;

        const url = SITE_URL + path;
        let page = withMetadata(home, data);
        page = swap(page, /(rel="canonical" href=")[^"]*(")/, url);
        page = swap(page, /("og:url"\s+content=")[^"]*(")/, url);

        mkdirSync(resolve(outDir, path.slice(1)), { recursive: true });
        writeFileSync(resolve(outDir, path.slice(1), "index.html"), page);
      }

      writeFileSync(
        resolve(outDir, "404.html"),
        swap(
          withMetadata(home, notFoundMetadata),
          /()<link rel="canonical"[^>]*>()/,
          '<meta name="robots" content="noindex" />',
        ),
      );
    },
  };
}
