# Web de Alldz Systems

La web pública, https://alldz-systems.site, rehecha el 2026-12-10 con el kit de marca v1 (registro Editorial). Astro 6 y Tailwind 4, sin frameworks de interfaz; se publica en Vercel con cada push a `master`.

## Páginas
`/` inicio · `/servicios` · `/como-trabajamos` · `/clientes` · `/productos` y `/productos/erp` · `/contacto` · `404`. Las rutas viejas `/proyectos` y `/erp` redirigen (en `astro.config.mjs` y `vercel.json`).

## Dónde se cambia cada cosa
- Textos, servicios, proceso, productos, número de WhatsApp e Instagram: `src/data/sitio.ts`.
- Colores y tipografías (del kit): `src/styles/global.css`.
- Cabecera, pie, cierre con WhatsApp: `src/components/`.
- Logo: `public/marca/`.

## Reglas
- Clientes: los siete de `src/data/sitio.ts` se muestran con su logo (en `public/clientes/`), el rubro y qué se hizo, con permiso del fundador. Nunca testimonios ni grabaciones inventadas, ni capturas con datos reales.
- Sin tarjetas ni cajas: listas con líneas finas, aire y tipografía grande (reforma del 2026-12-10).
- El número visible es el de WhatsApp Business (0995). Kuota y el ERP se muestran solo con datos ficticios.
- Voseo, sin promesas de plazos ni cifras que no se puedan demostrar.

## Desarrollo
```bash
pnpm install
pnpm dev       # localhost:4321
pnpm build     # dist/
```
Siempre pnpm, nunca npm.
