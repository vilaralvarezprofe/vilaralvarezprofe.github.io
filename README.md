# [![Crear, experimentar y compartir educación. Mercedes · Formación Profesional](.github/readme/portada.webp)](https://vilaralvarezprofe.github.io/)

Soy **Mercedes**, funcionaria de carrera de la especialidad de Formación y Orientación Laboral. Aquí comparto juegos, actividades para el aula y materiales para preparar oposiciones de FOL.

**[Visitar la web ↗](https://vilaralvarezprofe.github.io/)** · [Ir a la Ludoteca](https://vilaralvarezprofe.github.io/ludoteca/)

## ¿Jugamos?

Seis juegos para trabajar la **prevención de riesgos laborales** y las **relaciones laborales** en Itinerario Personal para la Empleabilidad I (IPE I). Podéis empezar sin registro.

<p align="center">
  <a href="https://vilaralvarezprofe.github.io/juegos/panel-prl/"><img src=".github/readme/panel-prl.webp" width="48%" alt="Jugar a Panel PRL. Tablero con una frase a medio resolver."></a>
  <a href="https://vilaralvarezprofe.github.io/juegos/detectives-de-riesgos/"><img src=".github/readme/detectives-de-riesgos.webp" width="48%" alt="Jugar a Detectives de riesgos. Dos escenas de una oficina para comparar."></a>
</p>

**[Panel PRL ↗](https://vilaralvarezprofe.github.io/juegos/panel-prl/)** · ¿Gastáis los puntos en una vocal o probáis con otra consonante? Descifrad la frase y resolved el reto de cada uno de los **8 paneles**.

**[Detectives de riesgos ↗](https://vilaralvarezprofe.github.io/juegos/detectives-de-riesgos/)** · Leed las instrucciones de la portada y pulsad **Empezar**. Buscad **5 diferencias** en cada uno de los **3 escenarios** y explicad qué riesgo supone cada cambio antes de señalarlo.

**[Auditoría PRL ↗](https://vilaralvarezprofe.github.io/juegos/auditoria-prl/)** · Leed las instrucciones de la portada y responded a los **15 expedientes**. En la inspección final, pulsad **Ver solución** para comparar cada respuesta y leer la explicación.

**[Expediente Savia Gestión ↗](https://vilaralvarezprofe.github.io/juegos/expedientes-laborales/)** · Revisad en equipo siete retos sobre fuentes del derecho laboral, participación y libertad sindical.

**[Radiografía laboral ↗](https://vilaralvarezprofe.github.io/juegos/radiografia-laboral/)** · Leed las instrucciones, clasificad **12 expedientes** y ordenad **14 tarjetas** de derechos, deberes y poderes empresariales. Al cerrar los dos retos podéis consultar el resultado y las soluciones razonadas.

**[Respuesta incorrecta ↗](https://vilaralvarezprofe.github.io/juegos/respuesta-incorrecta/)** · Jugad por equipos o en modo individual. Tenéis **cinco segundos** para responder mal a propósito y sumar un punto.

## El proyecto por dentro

La web está en desarrollo y **vilaralvarezprofe** es su título provisional. Inicio reúne la presentación y los accesos a las páginas en una vista compacta. La **Ludoteca** reúne las tarjetas que abren los juegos en una nueva pestaña. [**Calculadoras y trámites**](herramientas/) reúne servicios oficiales en dos bloques, Trabajo y derechos y Prestaciones y cotización. Sus enlaces se abren en una pestaña nueva. [**Preparación de oposiciones de FOL**](recursos/) muestra el Tema 2 completo del temario y la muestra de la programación didáctica de IPE I en un visor dentro de la página. También ofrece un enlace de contacto por correo para consultar sobre los materiales completos. [**Mis prompts**](prompts/) reúne cuatro fichas con instrucciones de uso y el texto completo para copiar. En **Sobre mí** puedes ver quién está detrás de la web.

El pie común de las páginas y los juegos reúne Instagram, el contacto por correo y el acceso al repositorio de GitHub.

<details>
<summary><strong>Cómo abrir la web en local</strong></summary>

Descarga el repositorio y abre [`index.html`](index.html) en tu navegador. No hace falta instalar nada. Las tipografías Fraunces e Inter se cargan desde Google Fonts. Sin conexión se usan las fuentes del sistema.

Cada juego incluye sus estilos, imágenes y código en un único archivo HTML. Puedes abrirlo por separado. [Detectives de riesgos](juegos/detectives-de-riesgos/index.html) pesa unos 16,5 MB y solo se descarga al abrir el juego.

</details>

<details>
<summary><strong>Dónde está cada cosa</strong></summary>

| Archivo o carpeta | Contenido |
| --- | --- |
| [`index.html`](index.html) | Portada y accesos a las secciones. |
| [`ludoteca/`](ludoteca/), [`recursos/`](recursos/), [`herramientas/`](herramientas/) y [`sobre-mi/`](sobre-mi/) | Páginas de sección. |
| [`recursos/muestras/`](recursos/muestras/) | Páginas de las muestras de Oposiciones FOL, renderizadas desde sus PDF y cargadas al abrir el visor. |
| [`prompts/`](prompts/) | Cuadrícula de Mis prompts, fichas individuales, función de copia y visor para la muestra de Editorial Sketch. |
| [`proyectos/`](proyectos/) | Redirección de la dirección anterior a Mis prompts. |
| [`styles.css`](styles.css) | Tipografía, colores y diseño para móvil y escritorio. |
| [`footer.css`](footer.css) | Estilos del pie común, compartidos también por los juegos. |
| [`script.js`](script.js) | Menú móvil y redirección de enlaces antiguos de Inicio a las páginas de sección. |
| [`assets/`](assets/) | Ilustración de la portada, retrato de Mercedes y capturas de la Ludoteca y Mis prompts. |
| [`juegos/`](juegos/) | [Panel PRL](juegos/panel-prl/), [Detectives de riesgos](juegos/detectives-de-riesgos/), [Auditoría PRL](juegos/auditoria-prl/) (versión 3), [Expediente Savia Gestión](juegos/expedientes-laborales/), [Radiografía laboral](juegos/radiografia-laboral/) y [Respuesta incorrecta](juegos/respuesta-incorrecta/). |
| [`.github/readme/`](.github/readme/) | Cabecera y vistas previas de este README. |
| [`AGENTS.md`](AGENTS.md) | Criterios de contenido, diseño, mantenimiento y publicación. |

Quedan pendientes el buscador y los filtros.

</details>

<details>
<summary><strong>Cómo añadir un juego y publicar los cambios</strong></summary>

1. Incorpora únicamente materiales seleccionados y autorizados por Mercedes.
2. Guarda el juego y sus dependencias en una subcarpeta de `juegos/`. Conserva el contenido y el funcionamiento del original.
3. Añade su ficha en [`ludoteca/index.html`](ludoteca/index.html) y comprueba el enlace relativo en móvil y escritorio.
4. Sigue el [procedimiento de revisión, commit y push](AGENTS.md). GitHub Pages publica desde la raíz de `main` y [`.nojekyll`](.nojekyll) evita el procesamiento con Jekyll.
5. Comprueba el despliegue y los archivos modificados en [la web publicada](https://vilaralvarezprofe.github.io/).

</details>
