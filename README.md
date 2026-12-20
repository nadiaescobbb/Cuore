# CUORE — Joyería y Relojería

CUORE es un sitio web y catálogo digital desarrollado para Joyería y Relojería CUORE, ubicado en Río Grande, Tierra del Fuego, Argentina.

El sitio reúne la oferta de joyería y relojería, los servicios del taller, la compra de oro y los datos de contacto del local. Las consultas se realizan por WhatsApp: no incluye carrito, checkout ni pagos online.

Sitio publicado: [https://www.cuorejoyeriayrelojeria.com/](https://www.cuorejoyeriayrelojeria.com/)

## Características

- Página principal con categorías, productos destacados, taller y ubicación.
- Catálogo de joyería con filtros por alianzas, anillos, collares, pulseras y aros.
- Catálogo de relojería con líneas Casio y selección de otras marcas.
- Página del taller propio para consultas sobre fabricación de alianzas y reparaciones.
- Campaña temporal de Navidad organizada por categorías e inventario con enlaces individuales de consulta por WhatsApp. La campaña está activa hasta el 01/01/2027.
- Compra de oro de 18 kt con tasación presencial en el local.
- Navegación responsive y menú móvil con gestión de foco y cierre por Escape.
- Metadatos y URL canónica específicos por ruta, datos estructurados, sitemap y robots.txt.

## Tecnologías

- React 19.2.0 y React DOM 19.2.0
- TypeScript 5.8.3
- Vite 7.3.1
- Tailwind CSS 4.2.1
- React Router DOM 7.18.7
- Lucide React 1.33.0
- ESLint 9.32.0
- Prettier 3.7.3

La interfaz combina componentes React con hojas CSS específicas por página. Tailwind CSS está integrado mediante `@tailwindcss/vite` y se carga desde `src/styles/globals.css`. Las variables visuales globales, tipografías, estilos base y layouts se definen en CSS propio dentro del proyecto.

## Organización del proyecto

```text
src/
├── main.tsx
├── app/
│   ├── App.tsx
│   └── router.tsx
├── components/layout/
│   ├── Header/
│   ├── Footer/
│   ├── WhatsAppButton/
│   ├── AppLayout.tsx
│   ├── RouteMetadata.tsx
│   └── ScrollToHash.tsx
├── hooks/
│   └── useMediaQuery.ts
├── pages/
│   ├── Home/
│   ├── Jewelry/
│   ├── Watches/
│   ├── Workshop/
│   ├── GoldPurchase/
│   ├── Christmas/
│   └── NotFound/
└── styles/
    └── globals.css

public/
├── favicon/
├── fonts/
├── optimized/
├── navidad-cuore/
├── sitemap.xml
└── robots.txt
```

Las rutas se definen en `src/app/router.tsx` y comparten `AppLayout`, que incluye header, footer, navegación por hash, metadatos y botón flotante de WhatsApp.

- `/`: página principal.
- `/joyeria`: catálogo de joyería.
- `/relojeria`: catálogo de relojería.
- `/taller`: taller propio.
- `/navidad`: campaña temporal de Navidad.
- `/compramos-oro`: compra de oro.
- Las rutas no definidas muestran una página visual de “no disponible” con código 404.

Los datos de joyería y relojería están definidos dentro de sus respectivas páginas. La campaña de Navidad utiliza un inventario tipado separado en `christmasInventory.ts`, con categoría, código, nombre, imagen y texto alternativo de cada producto.

Los enlaces de WhatsApp incluyen mensajes predefinidos según el producto o servicio consultado. Las imágenes se sirven desde `public/`, con variantes responsive y carga diferida donde corresponde.

## Instalación y ejecución

Node.js y npm son necesarios para ejecutar el proyecto. No hay una versión mínima de Node.js declarada en el repositorio.

```bash
git clone https://github.com/nadiaescobbb/Cuore.git
cd Cuore
npm install
```

### Desarrollo

```bash
npm run dev
```

### Producción

```bash
npm run build
npm run preview
```

La salida de producción se genera en `dist/`.

### Verificación y formato

```bash
npm run lint
npm run format
```

El despliegue está preparado para Vite y Vercel, con el contenido generado en `dist/` y redirección de rutas al archivo `index.html`.

## Estado actual

El sitio está publicado. La campaña de Navidad permanece disponible como una sección temporal hasta el 01/01/2027.