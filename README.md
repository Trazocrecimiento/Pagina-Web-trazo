# Trazo — Sitio web oficial

Sitio público de **TRAZO** (raíz de `trazocrecimiento.digital`): frontend estático
desacoplado construido con Astro, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger
y Lenis. La aplicación principal y el CRM viven aparte en Frappe.

## Stack fijado

- Node.js `>=22.23.4` (probado en Node 24).
- Astro `7.5.2` (output estático, `trailingSlash: "never"`).
- Tailwind CSS `4.3.5` + `@tailwindcss/vite` `4.3.5` (configuración CSS-first con
  `@import "tailwindcss";` y `@theme {}`).
- TypeScript `6.0.3` en modo estricto (`astro/tsconfigs/strict`).
- GSAP `3.15.1` (+ `ScrollTrigger`) y Lenis `1.3.32`.
- `@astrojs/sitemap` `3.7.8`.
- Fuentes locales vía Fontsource: Plus Jakarta Sans Variable, Inter Variable e
  IBM Plex Mono (sin solicitudes a Google Fonts).

Las versiones están fijadas exactamente en `package.json` y `package-lock.json`.

## Comandos

```bash
npm ci            # instalar dependencias
npm run dev       # desarrollo en http://localhost:4321
npm run check     # astro check (tipos y plantillas)
npm run build     # astro check + build estático en dist/
npm run preview   # servir dist/ localmente
```

## Variables de entorno

Copiar `.env.example` a `.env` y ajustar los valores antes de construir. Astro
inyecta las variables `PUBLIC_*` en tiempo de **build**; si cambian, hay que
reconstruir y volver a publicar `dist/`.

| Variable | Uso | Valor por defecto si falta |
|---|---|---|
| `PUBLIC_SITE_URL` | URL canónica del sitio (sin slash final) | `https://trazocrecimiento.digital` |
| `PUBLIC_FRAPPE_APP_URL` | Botón “Ingresar” / “Ingresar a la app” | `https://app.trazocrecimiento.digital` |
| `PUBLIC_FRAPPE_API_ENDPOINT` | POST del formulario de diagnóstico en Frappe | vacío → modo demo local |
| `PUBLIC_TURNSTILE_SITE_KEY` | Site key público de Cloudflare Turnstile (opcional) | vacío → sin widget |

> **Nunca** poner `api_key`, `api_secret`, contraseñas SMTP ni credenciales de
> administrador en variables `PUBLIC_*`: quedan visibles en el navegador. Las
> variables `PUBLIC_*` solo contienen URLs, site key pública y configuración no
> sensible. No commitear `.env`.

### Modo demo local

Si `PUBLIC_FRAPPE_API_ENDPOINT` está vacío, el formulario muestra un aviso
visible de **Modo demo local**, registra un `console.info` explícito y simula un
envío exitoso sin realizar red. Es útil para revisar UX/validación sin backend,
no para producción.

## Contrato de integración con Frappe

El formulario `DiagnosticForm.astro` usa `src/lib/frappe.ts` para enviar:

```http
POST {PUBLIC_FRAPPE_API_ENDPOINT}
Accept: application/json
Content-Type: application/json
```

Payload (JSON):

```json
{
  "full_name": "Laura Gómez",
  "email": "laura@clinica.ejemplo",
  "whatsapp": "+57 300 123 4567",
  "company": "Clínica Ejemplo",
  "sector": "Salud",
  "primary_goal": "Captar y convertir más oportunidades",
  "message": "Contexto opcional",
  "privacy_consent": true,
  "website": "",
  "turnstile_token": "opcional-si-hay-site-key",
  "utm_source": "opcional",
  "utm_medium": "opcional",
  "utm_campaign": "opcional",
  "page_path": "/diagnostico"
}
```

- `sector` ∈ `Salud`, `Estética`, `Servicios especializados`, `Otro`.
- `website` es el honeypot: debe llegar vacío; si llega con valor, el frontend
  no envía la petición y muestra éxito genérico.
- `turnstile_token` solo se incluye si `PUBLIC_TURNSTILE_SITE_KEY` está definido;
  el backend debe validarlo contra Cloudflare antes de aceptar el lead.
- Respuesta esperada: `2xx` con JSON `{ "message": "..." }` (string u objeto con
  `message`). Frappe devuelve `{ "message": ... }` por defecto.
- Errores: el cliente interpreta `_server_messages` y `ValidationError` de
  Frappe, y mapea 417/422 a validación, 429 a límite de intentos y 5xx a error
  temporal. Los stack traces y detalles internos no se muestran al usuario.
- Si el endpoint no permite CORS desde el dominio público, el formulario muestra
  un error de conexión con enlace de correo de respaldo. Configurar en Frappe los
  orígenes permitidos (`allow_cors`) o publicar el endpoint bajo el mismo dominio.
- Endpoint sugerido a implementar en Frappe: `trazo_web.api.submit_diagnostic`
  (aún no existe en `app-trazo`; el valor de `.env.example` es el contrato
  esperado, no una ruta ya desplegada).

## Editar contenido y marca

- **Textos, navegación, sistemas, industrias, pasos, métricas y enlaces de
  contacto:** `src/data/site.ts` es la fuente única. Los textos legales están en
  `src/pages/privacidad.astro` y `src/pages/terminos.astro`.
- **Casos:** `src/content/casos/*.md` con frontmatter validado por Zod en
  `src/content.config.ts` (`title`, `sector`, `tipo`, `resumen`, `contexto`,
  `sistema`, `arquitectura`, `resultado`, `aprendizajes`, `orden`, `destacado`).
  Las fichas actuales son **Arquitecturas de referencia**; no inventar
  testimonios, logos ni métricas de clientes (`flags.showClientLogos` y
  `flags.showAuditedMetrics` en `site.ts` están en `false`).
- **Marca:** `public/brand/` contiene los SVG oficiales optimizados con SVGO
  (`trazo-simbolo.svg` 1.3 KB, `trazo-logotipo.svg` 3.3 KB), la versión negativa
  para el footer (`trazo-logotipo-negativo.svg`), favicon `.ico`/`.png` y
  `apple-touch-icon.png`. La imagen Open Graph está en `public/og-trazo.png`
  (1200×630). El manual solo permite MAXWELL BOLD dentro de los SVG del
  imagotipo; no usar esa fuente en texto de UI.
- **Fuentes:** si el propietario entrega `.woff2` de Lufga, colocarlos en
  `public/fonts/` y declarar `@font-face` con `font-display: swap` en
  `src/styles/global.css` (reemplazando Plus Jakarta Sans en `--font-display`).
- **Contacto:** `site.contact.email` usa el buzón conocido
  `ceomiguel@trazocrecimiento.digital`. Cambiarlo si se crea un alias comercial.
  `site.contact.whatsappUrl` está vacío: si se agrega una URL, aparece como
  fallback del formulario y en el footer.
- **Legal:** privacidad y términos son una base clara para revisión legal del
  propietario; no constituyen asesoría legal. Actualizar la fecha al revisar.
- **Iconos UI:** `src/components/ui/Icon.astro` (SVG inline, sin dependencia
  externa).

## Arquitectura

```text
src/
├── components/
│   ├── layout/    BaseHead, Navbar, Footer, PageIntro
│   ├── home/      Hero, TrustStrip, ScrollNarrative, BentoSystems,
│   │              AiDarkSection, IndustryTabs, PillarsMetrics, MethodSteps, FinalCta
│   ├── ui/        Button, Badge, SectionHeader, Icon, SystemMockup, FlowSimulator
│   └── forms/     DiagnosticForm
├── content/casos/ Markdown con frontmatter validado
├── data/site.ts   Fuente única de contenido y tokens de configuración
├── layouts/       Layout.astro
├── lib/           motion.ts (Lenis + GSAP + limpieza), frappe.ts (cliente API)
├── pages/         index, sistemas, industrias, casos/[slug], nosotros,
│                  diagnostico, privacidad, terminos, 404
├── styles/        global.css (@theme, tokens, utilidades, view transitions)
├── content.config.ts
└── env.d.ts
```

### Motion y decisiones técnicas

- **Un solo RAF:** Lenis se sincroniza con `gsap.ticker`; `ScrollTrigger.update`
  se enlaza a Lenis. No hay `scroll-behavior: smooth` en CSS.
- **GSAP** ejecuta hero, reveal de secciones, narrativa sticky, línea del método
  y tabs (respetando `prefers-reduced-motion` con `gsap.matchMedia`). Los
  estados iniciales ocultos solo los crea GSAP; sin JS todo el contenido es
  visible.
- **Limpieza:** `pagehide` y `astro:before-swap` revierten contextos, eliminan
  ticker, destruyen Lenis y limpian listeners/clases. Sin `ClientRouter` por
  ahora; las transiciones entre páginas usan `@view-transition` nativo.
- **Accesibilidad:** skip link, focus visible azul `#0968AC`, menú móvil con
  focus trap + Escape, tabs con ARIA y teclado (flechas/Home/End), formulario con
  `aria-invalid`, errores descriptivos y `aria-live`, contraste AA en texto y
  estados de foco. El contenido nunca queda atrapado en `opacity: 0`.
- **Responsive:** auditado a 1440 px y 390 px sin desbordamiento horizontal.
- **Rendimiento:** sin frameworks de UI (solo Astro + TypeScript), fuentes
  locales con `font-display: swap`, logos SVG optimizados, sin videos ni JS de
  terceros salvo Turnstile si se activa.

## Pendientes del propietario / siguientes pasos

1. Definir `PUBLIC_FRAPPE_APP_URL` y `PUBLIC_FRAPPE_API_ENDPOINT` reales y
   desplegar el endpoint `trazo_web.api.submit_diagnostic` en Frappe con CORS.
2. Si se usa Turnstile, configurar `PUBLIC_TURNSTILE_SITE_KEY` (pública) y la
   validación con la secret key en el backend.
3. Revisión legal de privacidad y términos; añadir datos registrales/contacto
   definitivos si se requieren.
4. Reemplazar/confirmar correo de contacto y agregar WhatsApp si aplica.
5. Publicar casos reales con autorización y métricas verificables; mantener
   `tipo: "Caso real"` solo cuando corresponda.
6. Si se entrega Lufga en `.woff2`, integrarla y retirar Plus Jakarta Sans.
7. Despliegue del `dist/` en la raíz de `trazocrecimiento.digital` con HTTPS,
   compresión y caché adecuada; el `robots.txt` apunta al sitemap del dominio.

## QA realizado

- `npm run build` (incluye `astro check`): 0 errores, 0 warnings.
- 10 rutas indexables + `404.html` + `sitemap-index.xml`, `robots.txt`, OG y
  favicons. Comprobación de enlaces internos, anchors y assets: 0 errores.
- Pruebas headless (Chromium) de navegación, menú móvil, tabs de industria,
  simulador IA, filtros de casos, formulario (modo demo, éxito, validación,
  error de servidor, error de red, honeypot, doble envío y flujo con Turnstile
  simulado), `prefers-reduced-motion`, enlaces internos y ausencia de overflow
  a 1440 y 390 px.
- `axe-core` (WCAG 2.1 A/AA) en las rutas principales: 0 violaciones.
- Integración Frappe real pendiente: el contrato del formulario se validó con un
  endpoint simulado; `trazo_web.api.submit_diagnostic` aún debe implementarse
  en `app-trazo` y probarse de extremo a extremo con CORS.
