# Site educativo

Prototipo de estructura e identidad visual para una web educativa personal. El nombre «Site educativo» es provisional y no constituye una marca aprobada.

## Archivos

- index.html: estructura de la página y seis secciones de navegación.
- styles.css: paleta, tipografía, diseño adaptable y estados visuales.
- script.js: apertura y cierre del menú en pantallas pequeñas.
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

## Subir los archivos a GitHub

1. Crea o abre el repositorio privado destinado al proyecto.
2. Sube los archivos de la web y la carpeta `juegos`, conservando su estructura, y confirma el cambio en la rama de trabajo.
3. Mantén GitHub Pages desactivado hasta que autorices expresamente la publicación.

Subir el código al repositorio no publica la web. Al activar GitHub Pages, el sitio puede quedar accesible públicamente aunque el repositorio sea privado, según el plan y la configuración de GitHub. Consulta la documentación de GitHub Pages:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Cambios de contenido

No añadas materiales al sitio sin seleccionarlos y autorizarlos. Para añadir más juegos, guarda cada HTML con sus dependencias en una subcarpeta de `juegos` e incorpora su ficha y enlace en la sección Ludoteca de `index.html`.
