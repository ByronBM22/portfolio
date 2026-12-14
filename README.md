# Portafolio personal — Byron BM

Sitio web personal enfocado en **Desarrollo Frontend y Diseño UI**, construido para presentar mi perfil, habilidades técnicas, proyectos y canales de contacto mediante una interfaz moderna, accesible y adaptable a distintos dispositivos.

- **Sitio en vivo:** https://portfolio-byronbm22.vercel.app/

## Características principales

- **Sistema de diseño Dark Premium:** variables CSS centralizadas como tokens de diseño en `src/styles/variables.css` (paleta oscura, escala tipográfica fluida con `clamp()`, espaciados, radios y transiciones), enfoque *mobile-first* y nomenclatura **BEM** en cada componente.
- **Accesibilidad web:** HTML5 semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), jerarquía de encabezados con un único `<h1>`, enlace «Saltar al contenido», navegación por teclado (cierre del menú móvil con `Escape` y devolución del foco), atributos ARIA (`aria-label`, `aria-labelledby`, `aria-expanded`, `aria-controls`), respeto a `prefers-reduced-motion` y clase utilitaria `.oculto-visual` para lectores de pantalla.
- **Seguridad en despliegue:** cabeceras HTTP configuradas en `vercel.json` (`Content-Security-Policy` estricta que solo permite recursos del propio origen, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` y `Permissions-Policy`) y enlaces externos protegidos con `rel="noopener noreferrer"`.
- **Optimización de recursos y SEO básico:** avatar en formato WebP (`< 100 KB`) con `width`, `height` y `aspect-ratio` explícitos para evitar saltos de diseño, tipografía basada en la pila nativa del sistema (sin descargas externas) y metadatos canónicos y Open Graph básicos en `index.html`.

## Stack tecnológico

- **React (`^19.3.1`):** construcción de la interfaz mediante componentes funcionales modulares y hooks (`useState`, `useEffect`, `useRef`).
- **Vite (`^8.4.0`):** servidor de desarrollo rápido y empaquetador para producción.
- **JavaScript (ES Modules):** lógica de interfaz y datos estructurados de secciones.
- **HTML5:** estructura semántica del documento y metadatos en `index.html`.
- **CSS3:** estilos modulares por componente con Custom Properties, CSS Grid, Flexbox y media queries *mobile-first*.
- **pnpm:** único gestor de paquetes del proyecto.
- **Oxlint (`^1.94.0`):** herramienta de análisis estático para validar reglas de código y de React.
- **Vercel:** plataforma de despliegue continuo y aplicación de cabeceras de seguridad HTTP.

## Estructura del proyecto

```text
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── avatar.webp
│   ├── components/
│   │   ├── About.css
│   │   ├── About.jsx
│   │   ├── Contact.css
│   │   ├── Contact.jsx
│   │   ├── Footer.css
│   │   ├── Footer.jsx
│   │   ├── Hero.css
│   │   ├── Hero.jsx
│   │   ├── Navbar.css
│   │   ├── Navbar.jsx
│   │   ├── Projects.css
│   │   ├── Projects.jsx
│   │   ├── Skills.css
│   │   └── Skills.jsx
│   ├── styles/
│   │   └── variables.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitattributes
├── .gitignore
├── .oxlintrc.json
├── AI_RULES.md
├── index.html
├── package.json
├── pnpm-lock.yaml
├── README.md
├── vercel.json
└── vite.config.js
```

- **`public/`**: archivos estáticos servidos directamente desde la raíz (`favicon.svg`).
- **`src/assets/`**: recursos gráficos importados desde los componentes (`avatar.webp`).
- **`src/components/`**: componentes de interfaz (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Contact` y `Footer`), cada uno con su archivo `.jsx` y su hoja `.css` con clases BEM.
- **`src/styles/variables.css`**: definición global de los tokens de diseño en `:root`.
- **`src/index.css`**: estilos base globales, foco accesible (`:focus-visible`), soporte para `prefers-reduced-motion` y utilidad `.oculto-visual`.
- **`src/App.jsx` y `src/main.jsx`**: composición principal de las secciones y punto de montaje de React.
- **`index.html`**: plantilla HTML raíz en español con metadatos básicos de SEO y Open Graph.
- **`vercel.json`**: configuración de cabeceras HTTP de seguridad para el despliegue en Vercel.
- **`.oxlintrc.json` y `vite.config.js`**: configuración del linter estático y de Vite.
- **`AI_RULES.md`**: protocolo maestro de desarrollo, convenciones técnicas y registro de iteraciones.

## Instalación y uso local

### Requisitos previos

- **Node.js** en una versión LTS compatible con Vite 8 (por ejemplo, `20.19+` o `22.12+`).
- **pnpm** instalado globalmente o habilitado mediante Corepack.

### Comandos

Clonar el repositorio e instalar dependencias:

```bash
git clone https://github.com/ByronBM22/portfolio.git
cd portfolio
pnpm install
```

Scripts disponibles (ejecutar siempre con `pnpm`):

```bash
# Iniciar el servidor de desarrollo local
pnpm dev

# Ejecutar el análisis estático con Oxlint
pnpm lint

# Generar la compilación optimizada para producción en dist/
pnpm build

# Previsualizar localmente la compilación de producción
pnpm preview
```

## Metodología de trabajo con IA

Este proyecto se construyó de forma iterativa con apoyo de agentes de IA bajo las reglas definidas en `AI_RULES.md`. Cada iteración siguió un flujo controlado: inspección del estado del repositorio, análisis técnico sin modificaciones previas, presentación de un plan acotado, aprobación manual explícita antes de editar, validación obligatoria con `pnpm lint` y `pnpm build`, y control de versiones con Git.

## Créditos y transparencia

El avatar ilustrado que aparece en la sección de presentación (`Hero`) fue creado con una herramienta de IA generativa.

## Contacto

- **GitHub:** https://github.com/ByronBM22
- **LinkedIn:** https://www.linkedin.com/in/byron-b-689aa7347
