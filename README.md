🚀 AUDITEL_WEB

Sitio Web Corporativo – Telecomunicaciones

Proyecto de reconstrucción completa de un sitio web corporativo moderno para AUDITEL, desarrollado con Astro + TypeScript + Tailwind CSS, siguiendo buenas prácticas de arquitectura frontend y preparado para escalar.

📌 Descripción general

AUDITEL_WEB es un sitio web corporativo orientado al sector de telecomunicaciones y conectividad, diseñado para representar a la empresa de forma profesional, clara y moderna.

El proyecto fue desarrollado como una base sólida y escalable, no como un prototipo, priorizando:

Arquitectura limpia

Código mantenible

Separación de responsabilidades

Buenas prácticas reales de frontend

Preparación para futuras funcionalidades (CMS, formularios, i18n)

🧱 Stack tecnológico

Framework: Astro 4.x

Lenguajes: TypeScript, Astro, CSS

Estilos: Tailwind CSS (centralizado en un solo archivo)

Build & Deploy: GitHub Actions → Servidor propio

Control de versiones: Git + GitHub

📂 Estructura del proyecto
Auditel-Web/
├── src/
│   ├── componentes/        # Componentes reutilizables
│   │   ├── comunes/        # Header, Footer, Botones, Navegación
│   │   ├── inicio/         # HeroCarousel y secciones del Home
│   │   └── internos/       # Componentes para páginas internas
│   │
│   ├── layouts/            # Layouts base del sitio
│   │   ├── LayoutBase.astro
│   │   └── LayoutInterno.astro
│   │
│   ├── pages/              # Rutas del sitio
│   │   ├── index.astro
│   │   ├── sectores/
│   │   ├── soluciones/
│   │   ├── innovacion/
│   │   ├── nosotros/
│   │   └── noticias/
│   │
│   ├── datos/              # Contenido centralizado (TypeScript)
│   │   ├── navegacion.ts
│   │   ├── contenidoHome.ts
│   │   └── subpaginas.ts
│   │
│   ├── estilos/
│   │   └── global.css      # Tailwind + estilos globales
│   │
│   └── utilidades/
│       ├── helpers.ts
│       └── heroCarousel.ts # Lógica del Hero Carousel
│
├── public/
│   └── assets/             # Imágenes del sitio
│
└── .github/
    └── workflows/
        └── deploy.yml      # CI/CD automático
🧠 Principios de arquitectura

El proyecto sigue una separación estricta de responsabilidades:

Capa	Ubicación	Responsabilidad
Estructura	.astro	HTML y composición
Estilos	global.css	Diseño visual
Lógica	/utilidades/*.ts	Comportamiento JS
Contenido	/datos/*.ts	Textos y datos
Reglas clave

❌ No hay JS inline en componentes

❌ No hay CSS embebido en archivos .astro

✅ Un solo archivo de estilos global

✅ Contenido centralizado y tipado

🎨 Diseño y experiencia visual

Inspiración visual: Nokia.com

Diseño corporativo B2B

Paleta de colores por sección:

Sectores: Rojo / Naranja

Soluciones: Azul / Cyan

Innovación: Morado / Rosa

Nosotros: Azul / Morado

Totalmente responsive (desktop, tablet y mobile)

🖼️ Hero Carousel (Homepage)

El HeroCarousel es el componente principal del Home y cuenta con:

Slider automático (cada 7 segundos)

Pills interactivos (estilo corporativo)

Cambio dinámico de imagen y contenido

Pause on hover

Scroll horizontal en mobile

Estados controlados por data-active

📁 Arquitectura del Hero:

HTML: HeroCarousel.astro

Estilos: global.css

Lógica: heroCarousel.ts

Inicialización: LayoutBase.astro

📄 Gestión del contenido

Todo el contenido del sitio está centralizado en TypeScript:

Menús: src/datos/navegacion.ts

Contenido del Home: src/datos/contenidoHome.ts

Subpáginas: src/datos/subpaginas.ts

Esto permite:

Cambios rápidos sin tocar componentes

Escalabilidad

Posible integración futura con CMS

🚀 Desarrollo local
Requisitos

Node.js 18+

Instalación
npm install
Servidor de desarrollo
npm run dev

Disponible en:
👉 http://localhost:4321

🏗️ Build de producción
npm run build

Previsualizar build:

npm run preview
🔄 Deploy (CI/CD)

El proyecto utiliza GitHub Actions:

Se ejecuta automáticamente al hacer push a main

Pasos:

Instalación de dependencias

Build de Astro

Deploy al servidor

Archivo:
.github/workflows/deploy.yml

📊 Métricas aproximadas

Páginas: 25+

Componentes reutilizables: ~15

Assets: 30+ imágenes

Líneas de código: ~8,000+

Tiempo de build: ~5 segundos

🔮 Próximos pasos sugeridos

Newsletter en footer

Formulario de contacto funcional

Blog / CMS

Búsqueda global

Modo oscuro

Internacionalización (i18n)

👤 Autor

Ancco Condori Andre Favio
Proyecto desarrollado como pasantía individual en Diseño y Desarrollo de Software.

📄 Licencia

Proyecto interno / demostrativo para AUDITEL.