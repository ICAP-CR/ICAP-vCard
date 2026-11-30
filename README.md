# ICAP - vCard & Brochure Institucional

Plataforma interactiva para la presentación institucional y tarjeta de presentación digital (**vCard**) del **Instituto Centroamericano de Administración Pública (ICAP)**, organismo del Sistema de la Integración Centroamericana (SICA).

---

## 🚀 Estructura del Proyecto

```text
ICAP-vCard/
├── .github/workflows/         # Publicación automática en GitHub Pages
├── index.html                 # Punto de entrada (meta noindex: no aparece en buscadores)
├── public/
│   └── favicon.png
├── src/
│   ├── main.jsx               # Monta la app
│   ├── App.jsx                # Providers + selector de vista (Completa / Móvil 390px)
│   ├── Brochure.jsx           # Página principal: menú, navegación entre secciones, ajustes
│   │
│   ├── sections/              # Una pantalla del menú por archivo
│   │   ├── Hero.jsx, MissionVision.jsx, ValuesWheel.jsx, StatsSection.jsx
│   │   ├── SpecializationAreas.jsx, AuthoritiesSection.jsx, RegionalMap.jsx
│   │   ├── ProyectosAT.jsx, AlliesMarquee.jsx, ContactSection.jsx
│   │   └── Docencia*.jsx, FormacionVisionHero.jsx   # Menú de Docencia
│   │
│   ├── components/            # Piezas reutilizables (BottomSheet, KickerBadge, EscudoICAP,
│   │                          # VCardDownload, Icons, carruseles, pirámide/logo holográfico…)
│   ├── data/                  # Datos y constantes: proyectos, etiquetas, menú, formas del logo
│   ├── hooks/                 # Hooks propios (serpienteDeColor)
│   ├── i18n/                  # Textos ES/EN y su contexto
│   ├── theme/                 # Modo claro/oscuro
│   ├── styles/global.css      # Tailwind, fuentes e identidad ICAP
│   └── assets/                # Escudo, logo y logos de aliados
├── package.json
└── README.md
```

---

## 🎨 Contenido

- **Hero Institucional:** a pantalla completa, con el departamento activo (AT o Docencia), emblema ICAP y SICA 1954.
- **Misión y Visión**, **Valores Institucionales** (rueda orbital interactiva) e **ICAP en Cifras**.
- **Áreas de Especialización** y **Proyectos de Asistencia Técnica** con filtros por área y cliente.
- **Autoridades:** ficha volteable de la Dirección General.
- **Presencia Regional:** mapa interactivo de Centroamérica.
- **Red Institucional:** marquesina de organismos aliados (SICA, OPS/OMS, BID, FLACSO, etc.).
- **Docencia:** misión, impacto, investigación, publicaciones y áreas.
- **Contacto:** WhatsApp, correo, LinkedIn, agendar cita y guardar contacto (`.vcf`).

---

## 🛠️ Tecnologías Utilizadas

- **React 19**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide Icons**
- **Google Fonts** (*Raleway*, *Open Sans*, *IBM Plex Mono*)

---

## 💻 Instrucciones de Uso Local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Se abre en `http://localhost:5173/`.

3. **Compilar para producción:**
   ```bash
   npm run build
   ```

---

## 🌐 Publicación

El sitio está en **https://icap-cr.github.io/ICAP-vCard/**. Cada push a `main` lo
vuelve a compilar y publicar solo (`.github/workflows/deploy.yml`, GitHub Actions → Pages).
Las rutas son relativas (`base: './'`): el contenido de `dist/` funciona en cualquier
hosting estático (cPanel, IIS, Apache, Nginx), en la raíz de un dominio o en una subcarpeta.

**Links de entrada** (p. ej. desde la página oficial del ICAP):

- **https://icap-cr.github.io/ICAP-vCard/** → abre en Asistencia Técnica (Hero principal).
- **https://icap-cr.github.io/ICAP-vCard/docencia/** → abre en Docencia.

Es el mismo brochure con el switch de siempre; al cambiar de departamento la dirección del
navegador se actualiza sola. Al compilar, `vite.config.js` copia `index.html` a
`docencia/index.html` para que el servidor sirva esa ruta.

---

## 🔒 Buscadores

La página es pública (cualquiera con el enlace la abre) pero **no se indexa**: `index.html` lleva
`<meta name="robots" content="noindex, nofollow, …">`. No se usa `robots.txt` con `Disallow`
a propósito: si Google no puede rastrear la página, no ve el `noindex` y podría listar la URL igual.
