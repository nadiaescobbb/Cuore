import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { notFoundMetadata, pageMetadata, SITE_URL } from "./pageMetadata";

export default function RouteMetadata() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    const current = pageMetadata[pathname] ?? notFoundMetadata;

    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = current.title;

    let description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content = current.description;

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = canonicalUrl;

    const ogUpdates: Array<[string, string]> = [
      ["og:title", current.title],
      ["og:description", current.description],
      ["og:url", canonicalUrl],
    ];

    for (const [property, content] of ogUpdates) {
      let tag = document.querySelector<HTMLMetaElement>(
        `meta[property="${property}"]`,
      );
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.content = content;
    }
  }, [pathname]);

  return null;
}
