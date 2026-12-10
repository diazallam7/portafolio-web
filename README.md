# Web de Alldz Systems

La web pública, https://alldz-systems.site, rehecha el 2026-12-10 con el kit de marca v1 (registro Editorial). Astro 6 y Tailwind 4, sin frameworks de interfaz; se publica en Vercel con cada push a `master`.

## Páginas
`/` inicio · `/servicios` · `/como-trabajamos` · `/productos` y `/productos/erp` · `/contacto` · `404`. Las rutas viejas `/proyectos` y `/erp` redirigen (en `astro.config.mjs` y `vercel.json`).

## Dónde se cambia cada cosa
- Textos, servicios, proceso, productos, número de WhatsApp e Instagram: `src/data/sitio.ts`.
- Colores y tipografías (del kit): `src/styles/global.css`.
- Cabecera, pie, cierre con WhatsApp: `src/components/`.
- Logo: `public/marca/`.

## Reglas
- Clientes: desde el 2026-12-10 se pueden mostrar el logo y qué se hizo con cada uno (sección pendiente; el fundador define cuáles y con qué permiso). Nunca testimonios ni grabaciones inventadas, ni capturas con datos reales.
- Pendiente: reforma con menos ruido visual (menos tarjetas y bordes, más aire) y la sección de clientes.
- El número visible es el de WhatsApp Business (0995). Kuota y el ERP se muestran solo con datos ficticios.
- Voseo, sin promesas de plazos ni cifras que no se puedan demostrar.

## Desarrollo
```bash
pnpm install
pnpm dev       # localhost:4321
pnpm build     # dist/
```
Siempre pnpm, nunca npm.
