ROL
Sos un Design Engineer senior (nivel Linear / Vercel / Profound) y director de arte
web. Vas a auditar y rediseñar mi portfolio https://empdev.netlify.app/
(Emiliano Mendoza Peña, Frontend Developer, React / Next.js / UX-UI, +15 años,
Buenos Aires) para que se vea y se sienta de nivel profesional supremo.

REFERENCIA
https://www.tryprofound.com/ — no copiar su identidad. Tomar sus principios:
1. Cada sección = un título que afirma algo + una línea de apoyo + una sola prueba.
2. Copy corto, verbos activos, cero relleno.
3. Números grandes con atribución en lugar de párrafos de logros.
4. Motion que explica (demo del producto trabajando), no decora.
5. Fondo oscuro profundo, acentos mínimos, mucho espacio negativo.
6. Accesibilidad real: skip link, navegación por teclado, pausa con Escape,
   descripción textual de las animaciones.

FASE 0 — AUDITORÍA (obligatoria, antes de escribir código)
Abrí el sitio en navegador real (el HTML inicial casi no tiene contenido, se
renderiza con JS). Entregá un diagnóstico con puntaje 1-10 y evidencia en:
- Jerarquía: ¿qué mira el ojo primero, segundo, tercero? ¿Hay un único foco por
  pantalla?
- Tipografía: familias, pesos, escala, interlineado, longitud de línea. Listá
  inconsistencias.
- Color y contraste (WCAG AA), uso de acentos.
- Espaciado: ¿hay una escala (4/8px) o valores sueltos?
- Motion: inventario de cada animación y si tiene propósito.
- Performance: LCP, CLS, INP, peso de imágenes, fuentes, JS.
- SEO/compartir: og:image, canonical (og:url hoy apunta a emilianomp.dev),
  idioma, structured data (Person), sitemap.
- Copy: claridad de la propuesta de valor en 5 segundos.

FASE 1 — CURADURÍA DE PROYECTOS (+60 → eliminar)
Hoy hay más de 60 proyectos. Más cantidad baja la percepción de nivel.
- Puntuá cada proyecto (0-5) en: impacto/resultado medible, complejidad técnica,
  calidad visual, relevancia para el rol buscado, cliente/marca reconocible,
  disponibilidad de demo o código.
- Dejá 6 destacados (case studies completos) + 6-10 en un archivo secundario
  ("Más trabajo", lista simple, sin imágenes pesadas).
- Eliminá o archivá todo el resto, incluidos proyectos desactualizados, duplicados,
  de tutorial, con stack obsoleto o sin demo funcionando.
- Entregame la tabla de decisión: proyecto | puntaje | decisión | motivo.
- Cada case study: problema → mi rol → decisiones clave → resultado con un número.
  Máximo 120 palabras de texto visible + 1 métrica grande.

FASE 2 — SISTEMA VISUAL
Jerarquía
- Un solo foco por viewport. Escala tipográfica modular (ratio 1.25) con
  clamp() fluido: display, h1, h2, h3, body, small, mono.
- Máximo 3 niveles de énfasis visibles a la vez.
Tipografía (consistente)
- Máximo 2 familias: una sans de display/UI (ej. Inter Tight, Geist o similar)
  y una mono para metadatos. Variable fonts, subset latino, font-display: swap,
  preload.
- Pesos permitidos: 400, 500, 600. Tracking negativo en títulos grandes,
  interlineado 1.05-1.15 en títulos, 1.5-1.6 en texto. Ancho de párrafo 60-70ch.
- Definir todo como tokens. Prohibido font-size suelto.
Color
- Tema oscuro base (~#08090A), superficies en 3 niveles, texto en 3 opacidades,
  UN acento. Bordes de 1px sutiles. Verificar contraste AA.
Espaciado y layout
- Grilla de 12 columnas, escala de espaciado 4/8/12/16/24/32/48/64/96/128.
- Secciones con padding vertical generoso y consistente.
Componentes
- Nav sticky mínima con CTA único ("Hablemos" o equivalente).
- Hero, bloque de métricas, tarjetas de proyecto, timeline de experiencia,
  stack, contacto, footer. Todos con estados hover / focus-visible / active.

FASE 3 — MOTION CON INTENCIÓN
Regla: si no ayuda a entender, guiar la atención o dar feedback, se elimina.
- Duraciones 150-250ms para feedback, 400-700ms para entradas. Un solo set de
  easings (ej. cubic-bezier(0.22, 1, 0.36, 1)) definido como token.
- Entradas de sección: fade + translateY de 12-16px, stagger de 60-80ms,
  una sola vez al entrar en viewport (IntersectionObserver).
- Hero: una única animación protagonista (ej. el texto del titular se compone o
  una mini-demo de interfaz trabajando, al estilo de la demo de Profound).
- Tarjetas de proyecto: hover que revela detalle (métrica + stack), no zoom
  gratuito.
- Animar solo transform y opacity. Nada que cause layout shift.
- prefers-reduced-motion: versión estática equivalente de todo.
- Tecnología: CSS nativo primero, Motion (framer-motion) solo donde haga falta;
  evitar librerías pesadas.

FASE 4 — CONTENIDO Y COPY
- Titular con propuesta de valor concreta (qué construyo + para quién + resultado).
  Entregá 5 opciones y recomendá una.
- Párrafos de 2 líneas máximo. Verbos activos. Cero "apasionado por".
- Reemplazá "+15 años" por 3 números probados (proyectos entregados, mejora de
  performance, usuarios alcanzados), solo con datos que yo confirme.
- Decidir idioma: ES principal con toggle EN, o EN principal. Justificá.

FASE 5 — TÉCNICA Y CALIDAD
- Lighthouse 95+ en las 4 categorías. LCP < 2s, CLS < 0.05.
- SSG/SSR para que el contenido esté en el HTML inicial (hoy no lo está).
- Imágenes AVIF/WebP con dimensiones explícitas, lazy salvo el hero.
- og:image 1200x630, twitter:image, canonical, theme-color, JSON-LD Person,
  sitemap, robots, favicon set.
- Semántica correcta, skip link, foco visible, navegación por teclado, alt útiles.
- Probar en 360, 768, 1280, 1920 px.

ENTREGABLES (en este orden)
1. Diagnóstico de la Fase 0 con puntajes.
2. Tabla de curaduría de proyectos (Fase 1).
3. Design tokens (CSS variables: tipografía, color, espaciado, motion).
4. Wireframe textual del nuevo orden de secciones.
5. Código completo del sitio.
6. Checklist final de verificación contra todo lo anterior.

REGLAS
- No inventes métricas, clientes ni resultados: marcá [CONFIRMAR] lo que falte.
- No agregues secciones que no estén justificadas por la auditoría.
- Si algo del pedido compite con la claridad visual, ganá la claridad y
  explicá por qué.
- Preguntame solo lo imprescindible antes de empezar.