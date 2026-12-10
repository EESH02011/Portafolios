# Amairani Rosales Alarcón — Portafolio

Portafolio académico y profesional individual. Diseño Cinematic + Luxury + Network Universe: identidad oscura, acentos cereza y red de partículas interactiva. HTML5, CSS3, JavaScript sin dependencias, SVG y PDF.

## Ejecutar
Abre `index.html` en tu navegador o usa Live Server de VS Code. No requiere instalación ni base de datos.

## Proyectos y visuales
Las imágenes siguientes son mockups/diagramas ilustrativos, no capturas reales. Sustituir por capturas WebP optimizadas cuando estén disponibles.

![GoodCode, mockup](assets/img/goodcode.svg)
![MiApp, mockup](assets/img/miapp.svg)
![Active Directory, diagrama](assets/img/network.svg)
![César y ROT13, mockup](assets/img/cipher.svg)

## Estructura
- `index.html`: contenido semántico.
- `css/styles.css`: diseño adaptable y movimiento reducido.
- `js/main.js`: menú, filtros, modal, mapa de habilidades, validación y canvas.
- `assets/img/`: ilustraciones SVG ligeras.
- `docs/`: CV PDF.

## Publicación y commits auténticos
Crea un repositorio público `amairanirosales8-cmd.github.io` en GitHub. No inicialices con README si vas a usar los comandos siguientes desde la carpeta del proyecto. Instala Git si hace falta. Realiza y revisa cada etapa antes de continuar; no alteres fechas ni simules un historial previo.

```bash
git init
git branch -M main
git add index.html
git commit -m "feat: definir estructura semantica del portafolio"
git add css/
git commit -m "style: incorporar identidad visual y diseno responsivo"
git add js/
git commit -m "feat: integrar interacciones y validacion"
git add assets/ docs/
git commit -m "assets: incorporar ilustraciones y CV"
git add README.md .gitignore
git commit -m "docs: documentar proyecto y publicacion"
git remote add origin https://github.com/amairanirosales8-cmd/amairanirosales8-cmd.github.io.git
git push -u origin main
```

En GitHub, Settings > Pages > Build and deployment > Deploy from a branch > main > / (root) > Save. URL prevista: https://amairanirosales8-cmd.github.io/ (no publicada todavía). Comprueba la URL y añade la captura real del portafolio al README en un nuevo commit.

## Pendientes antes de entregar
- Crear y verificar `amairani.rosales.tech@gmail.com`; actualizar texto de contacto y CV, añadir enlace mailto y cambiar `CONTACT_CONFIRMED` a `true` en JS. El formulario actual valida pero no envía; con correo confirmado abre cliente local, no envía automáticamente.
- Subir repositorios reales de cada proyecto (sin contraseñas ni datos privados) y sustituir los avisos de repositorio pendiente por enlaces reales. Añadir demos solo si existen.
- Confirmar tecnologías de GoodCode y reemplazar etiquetas genéricas por su stack real.
- Probar menú, filtros, modal, formulario y CV en escritorio y móvil; verificar los enlaces profesionales.
- Sustituir mockups con capturas reales si se dispone de ellas; añadir captura real del sitio al README.
- Entregar enlace de repositorio y URL de producción después de publicar.

## Versión 2
Identidad orbital animada, sección sobre mí, barra de progreso, contador de proyectos y laboratorio funcional de cifrado César/ROT13 en JavaScript. La demo web es una adaptación educativa de la práctica Python.

## V3 — After Hours
Retratos personales, arte original generado, homenaje visual a The Weeknd con imágenes XO y The Highlights proporcionadas por la autora. No implica afiliación. Antes de publicar, revisar autorización de uso de imágenes de terceros y privacidad de los retratos.

## V4 — Galería XO
Seis tarjetas autobiográficas con giro 3D, activables mediante clic, toque o teclado. Ilustración de The Weeknd generada para el homenaje. Se retiraron los dos banners anteriores.
