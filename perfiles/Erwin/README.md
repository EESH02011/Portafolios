# Erwin Soto | Portafolio profesional

Portafolio web individual de Erwin Emmanuel Soto Saavedra, estudiante de Ingeniería Informática del ITESI. Identidad visual inspirada en videojuegos y tecnología, con enfoque profesional.

## Contenido y tecnología

HTML5 semántico, CSS responsive mobile-first, JavaScript sin dependencias, galerías de capturas WebP, navegación por categorías, modales, modo claro/oscuro y formulario con validación del cliente.

| Proyecto | Evidencias | Tecnología documentada |
|---|---:|---|
| DAIKOKU Finanzas | 7 | Interfaces y gestión de datos (stack exacto pendiente) |
| Lentes Studio | 7 | Comercio web (stack exacto pendiente) |
| Sistema de Inventarios | 5 | Next.js, MySQL |
| Cotizatec | 5 | Aplicación móvil, variante web (stack exacto pendiente) |
| Daleire | 8 | Desarrollo web (stack exacto pendiente) |
| Mi primera app | 6 | C#, .NET MAUI, Android; agenda con API Python/MySQL según CV |

Las 38 imágenes se extrajeron de Galería de capturas por proyecto, suministrada por el autor. El inventario de origen registra 21 proyectos y 49 imágenes; se seleccionaron seis proyectos para el catálogo final. Las pruebas de las aplicaciones se describen conforme a la galería, no como ejecuciones propias. No se atribuyen métricas comerciales ni contribuciones individuales sin evidencia.

### Ejemplos de capturas

![DAIKOKU, panel financiero de prueba](assets/projects/daikoku/02.webp)

![Inventarios, catálogo ficticio](assets/projects/inventario/02.webp)

![Daleire, primera versión](assets/projects/daleire/01.webp)

## Ejecución local

Extrae el archivo ZIP completo y abre `index.html` en el navegador. No requiere npm. También se puede iniciar un servidor estático en la carpeta, por ejemplo con `python -m http.server 8000` y abrir `http://localhost:8000`.

## Configuración antes de publicar

El correo, LinkedIn, Instagram, GitHub y la fotografía ya están configurados. Edita `js/config.js` para añadir los enlaces reales a repositorios y demos por identificador de proyecto. Actualiza el CV PDF con tus datos de contacto. El formulario valida entradas y abre el cliente de correo cuando se configure; sin correo, descarga un borrador local. No existe backend de envío.

## Publicar en GitHub Pages

1. Crea un repositorio público vacío en GitHub (sin README inicial).
2. Abre la carpeta extraída en una terminal. Comprueba `git log --oneline` para revisar los commits locales incluidos. No reinicialices el repositorio.
3. Añade el remoto real con `git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git` y ejecuta `git push -u origin main` tras autenticarte.
4. En Settings > Pages elige Deploy from a branch, main, / (root). Guarda y verifica la URL que GitHub muestre.
5. Revisa el sitio desde móvil y escritorio. No publiques datos privados ni código ajeno.

La publicación y los enlaces individuales de los proyectos siguen pendientes. La rama incluye cambios progresivos locales, no commits publicados en GitHub.

## Experiencia visual y música (V4)

Fondo de luces animadas, cuadrícula estelar, órbita decorativa, entrada del hero, revelado progresivo al desplazarse, barra de progreso y microinteracciones en tarjetas. Se respeta `prefers-reduced-motion` y se incluye un interruptor para detener las animaciones.

La sección Mi playlist incorpora los reproductores oficiales de YouTube de [De Mí Enamórate, Juan Gabriel (en vivo)](https://www.youtube.com/watch?v=pmjDuhIPUm0) y [5-7, Tito Double P y Junior H](https://www.youtube.com/watch?v=FhvpNlQXTZk). No se incluyen archivos de audio. La conexión al proveedor se inicia únicamente al elegir una canción; requiere Internet y está sujeta a las políticas del reproductor, restricciones regionales y del navegador. Existe un enlace directo de respaldo y un botón para detener el reproductor. No hay música automática al visitar la página.


## Actualización V6

- Se integró la fotografía de perfil de Erwin en la sección hero.
- Se optimizaron animaciones y efectos visuales para reducir la sensación de trabado, sobre todo en móviles y equipos modestos.
- En V7 se recuperó el historial Git local para cumplir la rúbrica.

## Actualización V7

- Paleta morado, negro y blanco, con tema claro opcional. Se conservaron los efectos de entrada, revelado, hover y HUD; se sustituyó el fondo animado pesado por un fondo estático y se pausan efectos decorativos fuera de pantalla.
- Playlist aleatoria de tres canciones mediante la API oficial de YouTube: [De Mí Enamórate](https://www.youtube.com/watch?v=pmjDuhIPUm0), [5-7](https://www.youtube.com/watch?v=fYisEGn8etQ) y [Abrázame Muy Fuerte](https://www.youtube.com/watch?v=h5N8wDy25F0). Controles de reproducción/pausa, silencio y siguiente; se evita repetir una canción hasta completar la ronda. Los controles flotantes se habilitan al seleccionar una canción.
- GitHub: https://github.com/EESH02011. No se presupone que los repositorios de cada proyecto estén publicados.
- Para probar la música, abre el sitio mediante HTTP: en Windows ejecuta `py -m http.server 8000` desde la carpeta extraída y visita http://localhost:8000. Si usas GitHub Pages, no necesitas servidor local. Los videos dependen de la conexión y disponibilidad de YouTube; la música inicia solo por acción del visitante.

En Windows también puedes ejecutar `Abrir_portafolio.bat` (requiere Python instalado). Mantén abierta la ventana del servidor mientras usas el sitio; ciérrala cuando termines.


## Actualización V8

- Se incorporan RIKI (Neton Vega), EoO (Bad Bunny) y Dynamite (BTS) mediante sus publicaciones oficiales de YouTube. La lista aleatoria ahora contiene seis canciones; conserva pausa, silencio y siguiente. No se incluyen archivos de audio.
- Se comprueba la correspondencia de las seis pistas entre HTML y JavaScript y la sintaxis del código; la reproducción integrada en tiempo real queda sin verificar.

## Actualización V9

- Se retiran Camino a la Luna y ProgramaSoft del catálogo y se conservan seis proyectos y 38 capturas. Las fichas describen la motivación del autor y distinguen trabajos escolares y personales.
- Se ajusta el reproductor de YouTube y se añade el modo de audio local: selecciona archivos de audio propios mediante el control de archivos; se reproducen en el navegador con pausa, silencio, siguiente y orden aleatorio. No se suministran canciones ni se suben los archivos seleccionados. Los enlaces de YouTube siguen disponibles.
- Los proyectos retirados permanecen en los commits anteriores de Git; si se requiere eliminar también su historial, no se debe publicar este historial sin revisarlo.
