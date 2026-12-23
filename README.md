# Portfolio

Portfolio personal de Alexander Echavarria Calle, desarrollador full stack en Madrid.

Angular 22 con prerender estático: el build genera HTML ya renderizado, así que no hace falta servidor Node en producción.

## Desarrollo

```bash
pnpm install
pnpm start
```

La app queda en `http://localhost:4200`.

## Build

```bash
pnpm build
```

El resultado estático sale en `dist/portfolio/browser/`. Se puede subir tal cual a Netlify, Vercel, GitHub Pages o Cloudflare Pages.

## Tests

```bash
pnpm test
```

## Editar el contenido

Todo el texto vive en `src/app/content/site.ts`: nombre, headline, secciones, stack, proyecto y enlaces. No hay datos repartidos por las plantillas.

Antes de publicar, cambia `site.url` en ese archivo por el dominio real y actualiza `canonical` y `og:url` en `src/index.html`.

## Estructura

```
src/
├── app/
│   ├── app.ts            # componente único de la página
│   ├── app.html          # plantilla
│   ├── app.css           # estilos y responsive
│   └── content/site.ts   # todo el contenido
├── styles.css            # tokens y estilos base
├── index.html            # metadatos, JSON-LD, fuentes
└── main.ts
public/
└── fonts/                # Geist variable, autoalojada (OFL)
```

## Diseño

Los tokens están en `src/styles.css`: fondo casi negro, un único acento naranja y una retícula de 1200px. El contraste cumple WCAG AA en todos los textos y los controles táctiles miden 44px como mínimo.
