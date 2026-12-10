# CLAUDE.md

Guía para trabajar en este repositorio: la web pública de Alldz Systems (https://alldz-systems.site).

## Comandos
```bash
pnpm dev       # servidor local en localhost:4321
pnpm build     # salida estática en dist/
pnpm preview   # ver el build
```
Siempre pnpm, nunca npm. No hay pruebas ni lint configurados.

## Cómo está armada
- Astro 6 + Tailwind 4 (plugin de Vite, sin `tailwind.config`). Sin frameworks de interfaz; cada componente lleva su CSS y, si hace falta, un `<script>` propio.
- `src/layouts/Base.astro`: cabecera, SEO (canónica, Open Graph, JSON-LD de la organización), fuentes, cabecera y pie, botón flotante de WhatsApp y la animación de aparición.
- `src/data/sitio.ts`: todos los textos de datos (contacto, navegación, rubros, servicios, proceso, productos). Cambiar textos ahí, no en las páginas.
- `src/styles/global.css`: tokens del kit de marca v1 (registro Editorial) y las clases base (`contenedor`, `seccion`, `boton`, `tarjeta`, `rejilla`).
- Páginas en `src/pages/`: inicio, servicios, como-trabajamos, clientes, productos (índice y erp), contacto y 404. Redirecciones de rutas viejas en `astro.config.mjs` y `vercel.json`.
- Publicación: Vercel, con cada push a `master`.

## Reglas de contenido
- Kit de marca: `alldz-marketing/contexto/kit-de-marca.md`. Papel, tinta y un solo ámbar por sección; Fraunces en titulares, IBM Plex Sans en texto.
- Clientes: los siete de `src/data/sitio.ts` se muestran con logo (`public/clientes/`), rubro y qué se hizo; el fundador confirmó cuáles y los permisos (2026-12-10). Nunca testimonios ni grabaciones inventadas, ni capturas con datos reales.
- Sin ruido visual: nada de tarjetas, cajas ni sombras. Listas con líneas finas (`.filas`, `.fila`, `.lista-fina`), aire y tipografía grande. Un cambio de diseño se maqueta antes de construirlo.
- Número visible: WhatsApp Business +595 995 616 312. Instagram `@alldzsystems`.
- Voseo paraguayo, profesional y directo. Sin promesas de plazos ni cifras que no se puedan demostrar. Sin emojis, sin fotos de stock, sin robots.
