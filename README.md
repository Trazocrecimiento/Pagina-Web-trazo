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
| `PUBLIC_FRAPPE_APP_URL` | Botón “Ingresar” / “Ingresar a la app” (tenant público actual) | `https://demo.trazocrecimiento.digital` |
| `PUBLIC_FRAPPE_API_ENDPOINT` | POST del diagnóstico en Frappe (`trazo_platform.forms.api.submit_diagnostic`) | vacío → modo demo local |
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

El diagnóstico es un **simulador interactivo** en `/diagnostico` que después pide solo los datos de contacto. Usa el módulo de formularios públicos de `app-trazo` (`Trazo Form`) y envía a `src/lib/frappe.ts`:

```http
POST {PUBLIC_FRAPPE_API_ENDPOINT}
Accept: application/json
Content-Type: application/json
```

Endpoint implementado en `app-trazo`: `trazo_platform.forms.api.submit_diagnostic`.

Payload (JSON):

```json
{
  "slug": "diagnostico-crecimiento",
  "answers": {
    "sector": "Salud",
    "captar": "A mano",
    "convertir": "No lo tengo",
    "gestionar": "A mano",
    "fidelizar": "No lo tengo",
    "full_name": "Laura Gómez",
    "email": "laura@clinica.ejemplo",
    "whatsapp": "+57 300 123 4567",
    "company": "Clínica Ejemplo",
    "privacy_consent": true,
    "diagnostic_score": 3,
    "diagnostic_level": "Operación manual",
    "recommendation_key": "convertir",
    "primary_goal": "Automatizar WhatsApp y agenda",
    "page_path": "/diagnostico",
    "utm_source": "opcional",
    "utm_medium": "opcional",
    "utm_campaign": "opcional"
  },
  "website": "",
  "turnstile_token": "opcional-si-hay-site-key"
}
```

- `slug` corresponde al `Trazo Form` `diagnostico-crecimiento` (se crea automáticamente en `after_migrate` y en `make demo-seed`). El formulario define los campos de simulación y contacto, y valida opciones/obligatorios/honeypot en servidor.
- `website` es el honeypot: si llega con valor, el backend responde éxito genérico sin crear registros. El frontend tampoco envía la petición.
- `turnstile_token` se envía solo si `PUBLIC_TURNSTILE_SITE_KEY` está definido. El backend lo valida contra Cloudflare únicamente si el tenant tiene `turnstile_secret_key` configurado; si no hay secret, no bloquea (modo desarrollo). Configurar ambos en producción.
- Respuesta esperada: `200` con `{ "message": { "ok": true, "message": "..." } }`. Frappe crea `Trazo Form Submission` (con `answers_json`), reutiliza/crea `Contact` y `CRM Lead`, y guarda UTM/página/puntaje en `answers_json` (claves extra permitidas).
- Errores: el cliente interpreta `_server_messages` y `ValidationError` de Frappe, y mapea 417/422 a validación, 429 a límite de intentos y 5xx a error temporal. Los stack traces y detalles internos no se muestran al usuario.
- **CORS obligatorio** si el sitio y Frappe están en dominios distintos. En el site del tenant:

```bash
bench --site <tenant> set-config -p allow_cors '["https://trazocrecimiento.digital","https://www.trazocrecimiento.digital","http://127.0.0.1:4321","http://localhost:4321"]'
# reiniciar backend/workers si el proceso mantiene la configuración en memoria
```

- **Turnstile en producción**: configurar `PUBLIC_TURNSTILE_SITE_KEY` en el build del sitio y `turnstile_secret_key` en `site_config.json` de Frappe (`bench --site <tenant> set-config turnstile_secret_key "<secret>"`). El secret nunca va en variables `PUBLIC_*`.
- **Agendamiento opcional**: al recibir éxito, el panel muestra “Agendar cita ahora” hacia `{PUBLIC_FRAPPE_APP_URL}/book/agenda-clinica?name=…&phone=…&email=…`. La página pública de agenda de Frappe precarga esos datos y reutiliza el Contact/Lead por correo o teléfono. El usuario también puede solo guardar el diagnóstico sin agendar.
- Si `PUBLIC_FRAPPE_API_ENDPOINT` está vacío, el formulario muestra el aviso visible de **Modo demo local**, simula el envío sin red y conserva todo el flujo del simulador.
- Detalle operativo del backend: `app-trazo/docs/operations/WEBSITE_DIAGNOSTIC.md`.

## Capturas reales de la app (datos demo)

`src/assets/app/` contiene capturas reales de la app local de Frappe con el dataset de demostración (`make demo-seed`), tomadas con Playwright a 2×/3× y optimizadas a WebP:

- `app-dashboard.webp` (tablero comercial / analítica);
- `app-inbox.webp` (bandeja omnicanal);
- `app-agenda.webp` (citas multi-sede);
- `app-crm.webp` (pipeline kanban CRM);
- `app-booking-mobile.webp` (reserva pública en móvil).

Se renderizan con `<Image/>` de `astro:assets` en `DeviceStage3D`, showcase, bento, industrias, sistemas, casos, nosotros y CTA final, siempre etiquetadas como **datos de demostración**. No provienen de clientes reales ni contienen información de pacientes. Para regenerarlas: `cd ../app-trazo && make demo-seed` y capturar de nuevo desde `http://localhost:8081` con datos ficticios.

### Fotografías humanas
`src/assets/photos/` contiene dos fotos de stock de Pexels (licencia Pexels, uso comercial gratuito) usadas en la sección “Lo humano primero” del home:
- `human-reception.webp` — foto de Cedric Fauntleroy, Pexels #4269203.
- `human-dentist.webp` — foto de Andrea Piacquadio / Olly, Pexels #3884101.

Se recomienda reemplazarlas por fotografía propia del equipo/cliente cuando exista, manteniendo el mismo encuadre.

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
  `contacto@trazocrecimiento.digital` (buzón oficial estandarizado).
  `site.contact.whatsappUrl` está vacío: si se agrega una URL, aparece como
  fallback del formulario y en el footer.
- **Legal:** privacidad y términos son una base clara para revisión legal del
  propietario; no constituyen asesoría legal. Actualizar la fecha al revisar.
- **Iconos UI:** `src/components/ui/Icon.astro` (SVG inline, sin dependencia
  externa).

## Oferta comercial: servicios y planes (2026-12-21)

El sitio publica la oferta comercial aprobada por el CTO, a partir de
`../app-trazo/docs/commercial/PLANES_PAQUETES_2026.md` y del catálogo de
marca/diseño definido para el sitio:

- **`/servicios`**: dos líneas de servicio. **Trazo Estudio** (branding,
  identidad visual, diseño gráfico, piezas, plantillas, landing pages y
  dirección de arte) con selector interactivo de necesidad que recomienda y
  expande uno de tres paquetes: Identidad esencial, Sistema de marca
  (recomendado) y Estudio mensual. **Plataforma Trazo** como línea recurrente
  con tarjetas enlazadas a `/planes`.
- **`/planes`**: cuatro planes (Esencial, Crecimiento, Élite, Empresarial) con
  toggle mensual/anual (descuento anual propuesto del 15% en los tres primeros;
  Empresarial a convenir), setup de implementación, límites desplegables por
  plan, recomendador interactivo por usuarios/sedes/WhatsApp/IA, comparativo de
  capacidades con filtro “Solo diferencias” y primera columna fija en móvil,
  add-ons propuestos y programa de implementación.
- **Home `#lineas`**: bloque “Dos líneas de servicio” con tarjetas interactivas
  de plan y paquete de marca; enlaces en navbar, menú móvil y footer.
- **Datos:** `src/data/commercial.ts` es la fuente única de planes, comparativo,
  add-ons, paquetes y procesos. Los precios son **propuesta de referencia en COP
  antes de IVA**, aprobados para publicación con la nota de alcance/condiciones;
  no incluyen conversaciones de Meta/WhatsApp ni consumo variable de LLM. Los
  paquetes de marca/diseño se cotizan por alcance (no tienen precio fijo
  publicado).
- **CTAs:** los botones de plan y paquete llevan a `/diagnostico` con parámetros
  UTM (`utm_source=planes|servicios`, `utm_medium=site`,
  `utm_campaign=<plan|paquete>`) para atribución en `Trazo Form Submission`, sin
  cambiar el contrato del endpoint.

## Arquitectura

```text
src/
├── components/
│   ├── layout/    BaseHead, Navbar, Footer, PageIntro
│   ├── home/      Hero, TrustStrip, AppShowcase, HumanTouch, CommercialLines,
│   │              BentoSystems, AiDarkSection, IndustryTabs, DiagnosticHome,
│   │              PillarsMetrics, MethodSteps, FinalCta
│   ├── ui/        Button, Badge, Icon, DeviceStage3D, AppFrame, FlowSimulator
│   └── forms/     DiagnosticForm (simulador + contacto + Turnstile)
├── content/casos/ Markdown con frontmatter validado
├── assets/app/    Capturas reales demo optimizadas (WebP)
├── assets/photos/ Fotografías humanas de stock (WebP, Pexels)
├── data/site.ts       Fuente única de contenido, simulador y datos demo
├── data/commercial.ts Planes, comparativo, add-ons, paquetes de marca y procesos
├── layouts/       Layout.astro
├── lib/           motion.ts (Lenis + GSAP + parallax/tilt/contadores),
│                  frappe.ts (cliente API del diagnóstico)
├── pages/         index, sistemas, servicios, planes, industrias, casos/[slug],
│                  nosotros, diagnostico, privacidad, terminos, 404
├── styles/        global.css (@theme, tokens, utilidades, view transitions)
├── content.config.ts
└── env.d.ts
```

### Motion y decisiones técnicas

- **Un solo RAF:** Lenis se sincroniza con `gsap.ticker`; `ScrollTrigger.update`
  se enlaza a Lenis. No hay `scroll-behavior: smooth` en CSS.
- **GSAP** ejecuta hero 3D scroll-untilt, reveal de secciones, showcase
  interactivo pinned (4 capturas reales con crossfade y KPIs), parallax
  multicapa (`[data-parallax]`), tilt 3D con puntero en `DeviceStage3D`,
  contadores/barras del bloque de métricas, línea del método y tabs. Todo usa
  `gsap.matchMedia` y respeta `prefers-reduced-motion`; en móvil el showcase no
  hace pin y se navega por tabs. Sin JS el contenido principal permanece visible.
- **Simulador de diagnóstico:** sliders de 3 niveles en 4 dimensiones (Captar,
  Convertir, Gestionar, Fidelizar) + sector; resultado en vivo con anillo,
  barras, prioridad y objetivo sugerido; panel de contacto final compacto;
  Turnstile perezoso; tarjetas flotantes glass con animación CSS y paralaje.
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

## Producción (2026-12-21)

- **URL:** https://trazocrecimiento.digital (`www.trazocrecimiento.digital` también responde con TLS).
- **Hosting:** VPS `srv2027397` (`179.236.234.110`), Nginx host + Let's Encrypt (certificado `trazocrecimiento.digital`, vence 2027-03-21, renovación automática certbot). Raíz estática: `/var/www/trazocrecimiento.digital`; vhost: `/etc/nginx/sites-available/trazocrecimiento.digital`.
- **Tenant Frappe público actual:** `https://demo.trazocrecimiento.digital` (mientras no exista un dominio definitivo de app). Endpoint: `https://demo.trazocrecimiento.digital/api/method/trazo_platform.forms.api.submit_diagnostic`; `allow_cors` configurado para el dominio raíz y `www`.
- **Formulario:** `Trazo Form` `diagnostico-crecimiento` activo en el tenant `demo`.
- **Build de producción:** variables usadas (sin secretos):
  ```bash
  PUBLIC_SITE_URL=https://trazocrecimiento.digital
  PUBLIC_FRAPPE_APP_URL=https://demo.trazocrecimiento.digital
  PUBLIC_FRAPPE_API_ENDPOINT=https://demo.trazocrecimiento.digital/api/method/trazo_platform.forms.api.submit_diagnostic
  PUBLIC_TURNSTILE_SITE_KEY=
  ```
- **Publicación estática:** `npm run build` y `rsync -az --delete --chmod=Du=rwx,Dg=rx,Do=rx,Fu=rw,Fg=r,Fo=r dist/ root@179.236.234.110:/var/www/trazocrecimiento.digital/`.
- **Oferta publicada (2026-12-21):** `/servicios`, `/planes` y bloque `#lineas` del home (commit `be4fffc`); precios de planes como referencia en COP antes de IVA sujetos a alcance/condiciones y paquetes de marca/diseño por cotización según alcance.
- **Smoke verificado en producción:** 12 rutas de contenido + 404 en apex y `www`, assets, sitemap (incluye `/servicios` y `/planes`), certificado TLS y HTTP→HTTPS; interacciones de `/servicios`, `/planes` y home `#lineas` verificadas en navegador; hero móvil sin recorte ni overflow horizontal a 390 px. La E2E previa del diagnóstico (POST real a Frappe → `Trazo Form Submission` + Contact + Lead + UTM, panel de éxito y agenda precargada) sigue vigente y no se repitió para no crear registros nuevos.
- **Turnstile:** desactivado en este despliegue porque no hay claves reales de Cloudflare. Para activarlo: `bench --site demo.trazocrecimiento.digital set-config turnstile_secret_key "<secret>"`, reiniciar backend, definir `PUBLIC_TURNSTILE_SITE_KEY` y reconstruir/publicar.

## Pendientes del propietario / siguientes pasos

1. Definir el dominio definitivo de la app cuando exista un tenant de producción
   (hoy los enlaces apuntan a `demo.trazocrecimiento.digital`) y actualizar
   `PUBLIC_FRAPPE_APP_URL`/`PUBLIC_FRAPPE_API_ENDPOINT` + rebuild.
2. Configurar Turnstile real: `turnstile_secret_key` en Frappe,
   `PUBLIC_TURNSTILE_SITE_KEY` en el build, y reconstruir/publicar.
3. Revisar con datos reales de la clínica el `Trazo Form`
   `diagnostico-crecimiento` y el agendamiento opcional (los datos demo actuales
   son ficticios).
4. Revisión legal de privacidad y términos; añadir datos registrales/contacto
   definitivos si se requieren.
5. Confirmar el buzón `contacto@trazocrecimiento.digital` en el proveedor de correo y agregar WhatsApp si aplica. Reemplazar las fotos de stock por fotografía propia cuando exista.
6. Publicar casos reales con autorización y métricas verificables; mantener
   `tipo: "Caso real"` solo cuando corresponda.
7. Si se entrega Lufga en `.woff2`, integrarla y retirar Plus Jakarta Sans.
8. Validar con el socio diseñador los entregables y precios/rangos de los
   paquetes de branding y diseño gráfico (hoy se cotizan por alcance), y revisar
   las tarifas propuestas de planes y add-ons antes de facturación/contratos
   (publicadas como precios de referencia en COP antes de IVA).

## QA realizado

- `npm run check`: 0 errores, 0 warnings, 0 hints.
- `npm run build`: 13 páginas (12 indexables) + `sitemap-index.xml` (12 URLs) + `robots.txt`; 0 enlaces internos/anchors/assets roto(s) (48 enlaces internos/anclas auditados).
- Pruebas headless (Chromium 1440, 1024, 900, 768, 390 y 360 px): sin overflow horizontal ni errores de consola en las 13 rutas; hero 3D, showcase pinned con tabs/teclado, menú móvil (focus trap/Escape/scroll lock), tabs de industrias, filtros de casos, `prefers-reduced-motion`.
- Oferta comercial: home `#lineas` (selección de plan/paquete), `/servicios` (selector de necesidad, paquete recomendado y alcance desplegable) y `/planes` (toggle mensual/anual, límites desplegables, recomendador, filtro de diferencias) probados con interacción real y enlaces/UTM correctos; comparativo con scroll horizontal por teclado y primera columna fija en móvil.
- Home: simulador de diagnóstico embebido (misma lógica y contrato que `/diagnostico`), sección humana con fotos locales optimizadas, limpieza de orbes/“bolitas” decorativas y kickers simplificados.
- Móvil: `DeviceStage3D` recompone el teléfono en flujo bajo el navegador (sin recorte ni desbordamiento); `.showcase` usa `overflow-x: clip` para evitar scroll horizontal por los haces decorativos (causaba viewport de 405 px en 390 px). El teléfono queda completamente dentro del stage en 390 y 360 px.
- Simulador de diagnóstico: valores por defecto, cambios en vivo de score/nivel/prioridad/objetivo, paso 1↔2, validación accesible, doble envío bloqueado, éxito, reset, honeypot, carga y enlace de agenda con datos precargados.
- Backend `app-trazo`: `bench --site frontend run-tests --module trazo_platform.tests.test_forms` → 9 tests OK (incluye Turnstile mockeado, honeypot, consentimiento, metadatos permitidos y creación de Submission/Contact/Lead).
- Integración local real contra Frappe: CORS/preflight OK, POST a `submit_diagnostic`, `Trazo Form Submission` + `Contact` + `CRM Lead` creados y `answers_json` con simulador + UTM + `page_path`; agenda pública con prefill por query params verificada.
- `axe-core` WCAG 2.1 A/AA + best-practice: 0 violaciones en 9 rutas (`/`, `/servicios`, `/planes`, `/sistemas`, `/industrias`, `/nosotros`, `/diagnostico`, `/privacidad`, `/terminos`) en desktop y móvil.
- **Producción:** E2E real con Chromium sobre `https://trazocrecimiento.digital` → `https://demo.trazocrecimiento.digital` (POST 200, éxito, agenda precargada, sin errores de consola ni recursos fallidos); smoke TLS/certificado, redirección HTTP→HTTPS, 11 rutas y assets OK. Registro QA eliminado.
- No verificado aún: Turnstile con credenciales reales de Cloudflare (desactivado por falta de claves); datos/productos reales de clientes.
