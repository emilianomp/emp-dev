# 🚀 Portfolio — Emiliano Mendoza Peña

> Frontend Developer · React 19 · Next.js · UX/UI · Buenos Aires

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Motion](https://img.shields.io/badge/Motion-11-FF0080?logo=framer&logoColor=white)](https://motion.dev)
[![License](https://img.shields.io/badge/License-MIT-22c55e)](./LICENSE)

Portfolio profesional construido con **React 19**, **Vite 6**, **Motion** y un sistema de diseño basado en CSS Custom Properties. Animaciones de scroll profesionales, arquitectura orientada a datos y estructura lista para producción.

---

## 📋 Tabla de contenidos

- [Demo](#-demo)
- [Features](#-features)
- [Stack](#-stack)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Arquitectura de datos](#-arquitectura-de-datos)
- [Primeros pasos](#-primeros-pasos)
- [Scripts](#-scripts)
- [Personalización](#-personalización)
- [i18n](#-internacionalización-i18n)
- [Deployment](#-deployment)
- [Performance](#-performance)
- [Roadmap](#-roadmap)

---

## 🌐 Demo

**Live:** [emilianomp.dev](https://emilianomp.dev)

---

## ✨ Features

| Feature | Detalle |
|---|---|
| ⚡ React 19 | `createRoot`, StrictMode, hooks modernos |
| 🎬 Motion 11 | `useInView`, `AnimatePresence`, spring transitions |
| 📦 Contenido centralizado | Todo en `src/data/content.json` |
| 🎨 Design system | CSS Custom Properties: paleta, tipografía, espaciado, radii |
| 📱 Responsive | Mobile-first, breakpoints desde 375px |
| ♿ Accesible | WCAG 2.1 AA, roles ARIA, skip-to-content, teclado |
| 🔍 SEO | Meta tags, Open Graph, Twitter Card |
| 🌍 i18n ready | Estructura preparada para ES/EN |
| 📊 Progress bar | Scroll progress en el navbar |
| 🍔 Mobile menu | Menú animado con AnimatePresence |

---

## 🛠 Stack

| Tecnología | Versión | Rol |
|---|---|---|
| React | ^19.0.0 | UI library |
| Vite | ^6.0.0 | Build tool + HMR |
| Motion | ^11.11.0 | Animaciones declarativas |
| CSS Modules | — | Estilos con scope local |
| CSS Custom Properties | — | Design tokens globales |

### ¿Por qué estas elecciones?

**React 19** — Concurrent Features, `use()` hook nativo, React Compiler listo. `createRoot` ya es el estándar, StrictMode ayuda a detectar side effects en desarrollo.

**Vite 6** — HMR instantáneo, ESM nativo, tree-shaking superior. El dev server inicia en < 500ms independientemente del tamaño del proyecto.

**Motion 11** — La evolución de Framer Motion como librería independiente. `useInView` maneja el IntersectionObserver internamente, `AnimatePresence` gestiona animaciones de entrada/salida con unmount limpio. Tree-shakeable: solo se bundle lo que se importa.

**CSS Modules + Custom Properties** — Sin runtime overhead de CSS-in-JS. Los tokens en `:root` son reutilizables globalmente, los módulos dan scope local a cada componente. El navegador optimiza las custom properties nativamente.

---

## 📁 Estructura del proyecto

```
portfolio-emp/
│
├── public/
│   └── favicon.svg                  # SVG favicon
│
├── src/
│   ├── components/                  # UI reutilizable
│   │   ├── Navbar.jsx               # Sticky nav + progress bar + mobile menu
│   │   ├── Navbar.module.css
│   │   ├── AnimatedTitle.jsx        # Títulos con slide-up por línea (Motion)
│   │   ├── AnimatedTitle.module.css
│   │   ├── RevealBox.jsx            # Scroll-triggered reveal (Motion useInView)
│   │   ├── TechTag.jsx              # Pill badge de tecnología
│   │   ├── TechTag.module.css
│   │   ├── StatCounter.jsx          # Count-up animado (Motion useInView)
│   │   ├── StatCounter.module.css
│   │   ├── SectionLabel.jsx         # Eyebrow label con línea decorativa
│   │   └── SectionLabel.module.css
│   │
│   ├── sections/                    # Secciones de la página
│   │   ├── Hero.jsx                 # Hero con split-title y card animada
│   │   ├── Hero.module.css
│   │   ├── Skills.jsx               # Grid de habilidades con stagger
│   │   ├── Skills.module.css
│   │   ├── Experience.jsx           # Timeline de experiencia laboral
│   │   ├── Experience.module.css
│   │   ├── Projects.jsx             # Grid de proyectos + "show more"
│   │   ├── Projects.module.css
│   │   ├── About.jsx                # Sobre mí + facts + idiomas
│   │   ├── About.module.css
│   │   ├── Contact.jsx              # Sección de contacto con orb animado
│   │   └── Contact.module.css
│   │
│   ├── hooks/
│   │   ├── useContent.js            # Acceso centralizado al JSON de contenido
│   │   └── useScrollProgress.js     # Progreso de scroll (RAF-throttled)
│   │
│   ├── data/
│   │   └── content.json             # ⭐ TODA la información del portfolio
│   │
│   ├── styles/
│   │   └── global.css               # Design tokens + reset + utilidades
│   │
│   ├── App.jsx                      # Root component + footer
│   ├── App.module.css
│   └── main.jsx                     # Entry point (React 19 createRoot)
│
├── index.html                       # HTML shell con SEO meta tags
├── vite.config.js                   # Vite + path alias @/
├── package.json
├── .eslintrc.json
├── .prettierrc
├── .gitignore
└── README.md
```

---

## 📦 Arquitectura de datos

### `src/data/content.json` — fuente única de verdad

```
content.json
├── meta          → SEO: título, descripción, URL, locale
├── person        → nombre, bio, quote, contacto, redes
├── stats[]       → números animados del hero (value, suffix, label)
├── featuredTags[]→ pills de tecnología en la hero card
├── skills[]      → grupos { id, category, items[] }
├── experience[]  → { id, role, company, period, location, current, description, stack[] }
├── projects[]    → { id, type, title, description, stack[], url, repo, featured }
├── education[]   → { id, degree, institution, year }
├── languages[]   → { name, level }
├── interests[]   → string[]
└── nav[]         → { label, href }
```

### Hook de consumo

```jsx
import { useContent } from '@/hooks/useContent'

export default function MySection() {
  const { person, skills, projects } = useContent()
  // todos los datos disponibles con desestructuración
}
```

### Actualizar contenido — ejemplos

```json
// Nuevo trabajo en experience[]
{
  "id": "nuevo-trabajo",
  "role": "Senior Frontend Developer",
  "company": "Mi Nueva Empresa",
  "period": "Jan 2025 – Present",
  "location": "Buenos Aires, Argentina",
  "current": true,
  "description": "Descripción del rol...",
  "stack": ["React", "TypeScript", "AWS"]
}

// Nuevo proyecto en projects[]
{
  "id": "mi-proyecto",
  "type": "Web App · React",
  "title": "Nombre del Proyecto",
  "description": "Descripción clara y concisa.",
  "stack": ["React", "Node.js", "PostgreSQL"],
  "url": "https://miproyecto.com",
  "repo": "https://github.com/emilianomp/mi-proyecto",
  "featured": true
}
```

---

## 🚀 Primeros pasos

### Prerrequisitos

- Node.js >= 18.0.0
- npm >= 9.0.0

### Instalación

```bash
# Clonar
git clone https://github.com/emilianomp/portfolio.git
cd portfolio-emp

# Instalar dependencias
npm install

# Iniciar dev server
npm run dev
# → http://localhost:5173
```

---

## 📜 Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Dev server con HMR en puerto 5173 |
| `npm run build` | Bundle optimizado en `dist/` |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | ESLint sobre `src/` |
| `npm run format` | Prettier sobre `src/` |

---

## 🎨 Personalización

### 1. Contenido → editar `src/data/content.json`

Sin tocar JSX. Agregar trabajos, proyectos, cambiar bio, email, redes.

### 2. Colores → editar `src/styles/global.css`

```css
:root {
  --darkred:  #1a5276;   /* Color principal  */
  --sky:    #4fc3f7;   /* Acento           */
  --ivory:  #f7f4ee;   /* Fondo claro      */
  --slate:  #1d2d44;   /* Fondo oscuro     */
  --ink:    #0c0e14;   /* Texto principal  */
}
```

### 3. Tipografías → `index.html` + `global.css`

Reemplazar el link de Google Fonts y las variables:

```css
:root {
  --font-display: 'Tu Display Font', serif;
  --font-body:    'Tu Body Font', sans-serif;
  --font-mono:    'Tu Mono Font', monospace;
}
```

### 4. Animaciones → `RevealBox` y `AnimatedTitle`

```jsx
// Cambiar dirección de reveal
<RevealBox direction="left" delay={0.2}>...</RevealBox>

// Dirección: 'up' | 'left' | 'right' | 'scale'

// Cambiar velocidad en RevealBox.jsx
transition={{ duration: 0.5, ... }}  // más rápido
transition={{ duration: 1.0, ... }}  // más lento
```

---

## 🌍 Internacionalización (i18n)

Estructura preparada. Para activar:

**1.** Duplicar y traducir: `src/data/content.es.json`

**2.** Actualizar `useContent.js`:

```js
const loaders = {
  en: () => import('@/data/content.json'),
  es: () => import('@/data/content.es.json'),
}

export function useContent(lang = 'en') {
  const [data, setData] = useState(null)
  useEffect(() => {
    loaders[lang]?.().then(m => setData(m.default))
  }, [lang])
  return data
}
```

**3.** Agregar un toggle de idioma en `Navbar.jsx`.

---

## 🚢 Deployment

### Vercel (recomendado — 1 click)

```bash
npm i -g vercel
vercel --prod
```

O conectar el repo en [vercel.com](https://vercel.com) para CI/CD automático en cada push.

### Netlify

```bash
npm run build
# Subir carpeta dist/ en netlify.com/drop
```

### GitHub Pages

```bash
# En package.json agregar:
# "homepage": "https://emilianomp.github.io/portfolio"
# "predeploy": "npm run build"
# "deploy": "gh-pages -d dist"

npm install --save-dev gh-pages
npm run deploy
```

---

## 📊 Performance targets (Lighthouse)

| Métrica | Target |
|---|---|
| Performance | ≥ 95 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | 100 |

**Optimizaciones aplicadas:**
- Code splitting automático por Vite
- Fonts con `preconnect` + `display=swap`
- `requestAnimationFrame` throttling en scroll listeners
- Animaciones respetan `prefers-reduced-motion`
- CSS sin runtime overhead

---

## 🗺 Roadmap

- [ ] Modo oscuro (`prefers-color-scheme` + toggle)
- [ ] Versión en español (`content.es.json`)
- [ ] Sección de testimonios
- [ ] Formulario de contacto (Resend / EmailJS)
- [ ] View Transitions API entre secciones
- [ ] Blog con MDX
- [ ] Tests con Vitest + Testing Library

---

## 📄 Licencia

MIT © 2025 [Emiliano Mendoza Peña](https://emilianomp.dev)

---

<p align="center">
  Construido con React 19 · Vite 6 · Motion · Buenos Aires 🇦🇷
</p>
