# web-claudia-cakes

Frontend web de **Claudia Cakes** construido con **Next.js 16 (App Router + SSR)**, **React 19**, **TypeScript** y **Tailwind CSS v4**, optimizado para **SEO** y conectado al microservicio `ms-claudia-cakes`.

## Características principales

- **SSR + SEO técnico completo:** renderizado en servidor del catálogo, Metadata API (canonical, Open Graph, Twitter cards), imagen social dinámica (`/opengraph-image`), datos estructurados JSON-LD (`schema.org/Bakery` + `OfferCatalog`), `/sitemap.xml` y `/robots.txt`.
- **Catálogo interactivo:** filtros múltiples por categoría con chip de reinicio (_Todas_), grilla responsive uniforme (`aspect-square`, 0 CLS), modal de detalle con consulta directa por WhatsApp para cada torta y paginación amigable para SEO.
- **Integración con `ms-claudia-cakes`:**
  - `GET /api/v1/categories`
  - `GET /api/v1/cakes`
  - `POST /api/v1/notifications/whatsapp-clicks`

## Levantar en local

### 1. Crear `.env.local`

```bash
cp .env.example .env.local
```

_(Si quieres probar contra la API de producción directamente, pon `NEXT_PUBLIC_API_BASE_URL=https://api.claudiacakes.site` y `API_INTERNAL_BASE_URL=https://api.claudiacakes.site` en `.env.local`)._

### 2. Instalar dependencias y ejecutar

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Formatear y verificar (antes de hacer commit / PR)

```bash
npm run format && npm run verify
```

Para solo validar formato, ESLint, TypeScript y build de producción (como en CI):

```bash
npm run verify
```
