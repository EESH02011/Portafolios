# Integrar el portafolio de Juan

Copia la carpeta `juan/` completa en el mismo nivel que el archivo `index.html` del menú del equipo. El portafolio usa rutas relativas y funciona dentro de un repositorio de GitHub Pages, un sitio estático en Vercel o Netlify y una vista local.

```text
sitio-del-equipo/
├── index.html
└── juan/
    ├── index.html
    ├── assets/
    ├── css/
    ├── js/
    └── docs/
```

Agrega un enlace desde el menú del equipo.

```html
<a href="./juan/index.html">Juan Damian Aguirre Sierra</a>
```

Los enlaces «Portafolios del equipo» en el encabezado y el pie apuntan a `../index.html`. Si el menú usa otra ubicación, ajusta ambas rutas en `juan/index.html`.

## Publicación conjunta

Para GitHub Pages, configura el repositorio del equipo para servir la rama y carpeta que contienen el menú. La URL individual será la URL base del sitio seguida de `juan/`. En Vercel o Netlify, publica como sitio estático la carpeta que contiene el menú y los portafolios. Abre el portafolio desde el menú publicado y comprueba el enlace de regreso, la descarga del CV y el contacto.

## Historial de cambios

El archivo `historial-portafolio-juan.bundle` contiene cuatro commits del portafolio. Si el repositorio del equipo todavía no contiene la carpeta `juan/`, puedes incorporar los commits en orden en vez de copiar la carpeta. Ejecuta estos comandos desde la rama de integración del repositorio del equipo y ajusta la ruta del bundle.

```sh
git fetch "/ruta/historial-portafolio-juan.bundle" refs/heads/portafolio-juan
git cherry-pick "FETCH_HEAD~3" "FETCH_HEAD~2" "FETCH_HEAD~1" FETCH_HEAD
```

Conserva los commits al subir los cambios a GitHub. Si la carpeta se copió antes, conserva una copia de sus ajustes y decide con el equipo cómo integrar el historial antes de aplicar los commits.

## Enlaces y funcionamiento

- Añade el enlace al perfil real de GitHub en la sección Contacto y sustituye el texto «Enlace al código original pendiente» de cada ficha por el enlace de su repositorio cuando esté disponible.
- Las prácticas de SSIS y de agenda incluyen demostraciones web. Son ejemplos interactivos de los conceptos de cada proyecto. El caso de Papelería describe el proyecto de escritorio en equipo y su evidencia documentada.
- El formulario valida los campos en el navegador y abre un borrador con `mailto:`. El visitante envía el correo desde su aplicación. Si el portal incorpora un servicio de formularios, se puede conectar en `js/contacto.js`.
- El CV descargable se preparó a partir del archivo de Juan y usa correo y LinkedIn como vías de contacto.
