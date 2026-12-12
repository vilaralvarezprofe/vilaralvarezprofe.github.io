# Site educativo

Prototipo de estructura e identidad visual para una web educativa personal. El nombre «Site educativo» es provisional y no constituye una marca aprobada.

## Archivos

- index.html: estructura de la página y seis secciones de navegación.
- styles.css: paleta, tipografía, diseño adaptable y estados visuales.
- script.js: apertura y cierre del menú en pantallas pequeñas.
- AGENTS.md: propósito, alcance e instrucciones de trabajo para agentes, basados en la documentación aprobada de Notion y las indicaciones posteriores de Mercedes.
- juegos/panel-prl/index.html: juego Panel PRL.
- juegos/detectives-de-riesgos/index.html: juego Detectives de riesgos.
- .gitignore: archivos locales y salidas que no deben incorporarse al repositorio.

## Alcance de esta entrega

Incluye la portada, navegación y las secciones Ludoteca, Recursos, Herramientas, Mis proyectos y Sobre mí. Sigue la identidad visual aprobada: Fraunces e Inter, crema, tinta, naranja, bergamota y lavanda.

La Ludoteca incorpora dos juegos reales de Prevención de Riesgos Laborales para IPE I, seleccionados por Mercedes. Las demás secciones están preparadas para recibir materiales auténticos cuando se seleccionen.

Cada juego tiene una ficha con su descripción y un enlace para jugar en una nueva pestaña. El menú móvil también funciona. El buscador, los filtros, las descargas y la vista previa de PDF todavía no están implementados.

## Juegos de la Ludoteca

- **Panel PRL:** ocho paneles para descifrar frases y resolver retos por equipos. Copia íntegra del archivo original `Panel_PRL.html`.
- **Detectives de riesgos:** comparación de escenas para localizar factores de riesgo en tres escenarios, con marcador por equipos. Copia íntegra del archivo original `Detectives_de_riesgos_IPE_I.html`.

Los juegos conservan su contenido, diseño y funcionamiento originales. Son autónomos: sus estilos, scripts e imágenes están incluidos en sus respectivos HTML. No necesitan acceso a Dropbox ni servicios adicionales. Detectives de riesgos ocupa unos 16,5 MB por sus imágenes integradas; solo se carga al abrir el juego, no al visitar la portada.

## Vista previa local

Abre index.html en un navegador. Las fuentes Fraunces e Inter se cargan desde Google Fonts; si no hay conexión, se mostrarán las tipografías de reserva del sistema.

## Control de cambios y publicación

Repositorio: https://github.com/vilaralvarezprofe/vilaralvarezprofe.github.io

Web pública: https://vilaralvarezprofe.github.io/

El repositorio se llama `vilaralvarezprofe.github.io` para servir la web en la raíz del sitio de usuario de GitHub Pages.

Mercedes autorizó el 12 de diciembre de 2026 hacer commit y push automáticamente al terminar cada cambio solicitado, y publicar la web en GitHub Pages. Estas indicaciones sustituyen la restricción anterior de mantener la publicación desactivada. El procedimiento completo está en `AGENTS.md`.

La publicación se configura desde la rama `main`, carpeta raíz. Los cambios subidos a esa rama actualizarán la web mediante GitHub Pages. El sitio utiliza archivos estáticos; `.nojekyll` evita que se transformen mediante Jekyll.

Comprobar el despliegue antes de afirmar que una actualización está disponible públicamente. El sitio sigue en desarrollo: las secciones vacías y las funcionalidades pendientes indicadas arriba no representan contenido o funciones terminadas.

## Cambios de contenido

No añadas materiales al sitio sin seleccionarlos y autorizarlos. Para añadir más juegos, guarda cada HTML con sus dependencias en una subcarpeta de `juegos` e incorpora su ficha y enlace en la sección Ludoteca de `index.html`.
