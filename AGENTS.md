# Instrucciones para trabajar en este repositorio

## Propósito y destinatarios

Esta es la web educativa personal de Mercedes, docente de Formación Profesional. Su propósito es crear, experimentar y compartir educación: reunir juegos, experiencias interactivas, recursos, herramientas y proyectos propios para ponerlos a disposición de docentes y estudiantes.

La web puede crecer hacia otros ámbitos educativos; no se limita a FOL, IPE ni PRL. Debe conservar la identidad de su autora y la utilidad educativa, sin convertirse en un portafolio docente convencional, una web corporativa, un blog autobiográfico ni un repositorio impersonal. «vilaralvarezprofe» es el título provisional de la web.

## Referencias y decisiones vigentes

El sentido y el alcance proceden de estas páginas de Notion, consultadas el 12 de diciembre de 2026:

- [Biblioteca web de recursos educativos](https://www.notion.so/406c1225d4798154b001df1915e76399).
- [Prompt maestro de construcción · Versión original aprobada](https://www.notion.so/406c1225d4798154a62df634fc6f785c), referencia completa del proyecto.
- [Especificación aprobada · Fases 1–5](https://www.notion.so/406c1225d47981daad5dd67e16587081), síntesis de las decisiones.
- [Hoja de ruta · Site](https://www.notion.so/5e2522521f2a40b68e1684fa86453406), seguimiento de entregas.

Las instrucciones posteriores y explícitas de Mercedes prevalecen sobre la planificación histórica. En particular, el 12 de diciembre de 2026 autorizó hacer commit y push automáticamente al terminar cada cambio y publicar la web. Esta autorización sustituye la restricción anterior de mantener GitHub Pages desactivado o pedir permiso para cada subida. No reiniciar la Entrega 1 por las instrucciones de inicio del prompt original: continuar sobre el proyecto existente.

Consultar Notion cuando haya que recuperar decisiones no recogidas aquí. No asumir que una tarea antigua pendiente describe el estado técnico actual: contrastarlo con el código y GitHub. No modificar Notion como efecto secundario de trabajar en la web.

## Estructura y alcance funcional

Mantener las seis secciones aprobadas, cada una en su propia página:

- **Inicio:** presentación breve, acceso a las secciones, búsqueda global y selección manual de publicaciones reales de Instagram y LinkedIn. Sin fotografía personal dominante, biografía extensa ni feed automático.
- **Ludoteca:** juegos educativos y retos, con tarjetas visuales y filtros por temática y tipo de juego. Juegos propios en el navegador; incrustación o enlace para externos. Sin registro para jugar.
- **Preparación de oposiciones de FOL:** presentación concisa de los materiales propios para opositores y acceso a muestras reales del temario y, cuando esté disponible, de la programación didáctica. No convertirla en una tienda o catálogo amplio hasta que Mercedes lo solicite. La muestra actual es el Tema 1 completo, en PDF.
- **Herramientas:** selección de servicios externos y sitios de referencia, con descripción de su uso y enlace al sitio original. Mostrar las tarjetas agrupadas por actividad. Filtros previstos por temática y finalidad.
- **Mis prompts:** colección de prompts propios para tareas reales, con cuatro tarjetas y una ficha con URL propia para cada prompt. Mostrar instrucciones breves de uso, el texto completo, un botón para copiarlo y una muestra real cuando aporte valor. La sección prescinde de filtros y categorías.
- **Sobre mí:** presentación breve y contacto con datos expresamente facilitados por Mercedes.

Temáticas transversales: Prevención de riesgos laborales; Empleabilidad y orientación; Emprendimiento; Competencias digitales e IA; Desarrollo personal y profesional. Un contenido puede tener varias temáticas sin duplicarse. No mostrar filtros de categorías vacías ni separar visitantes por perfil docente/alumnado.

El buscador previsto funciona localmente por título, descripción, temáticas y palabras clave, con resultados dinámicos y restricción por sección. Cada filtro permite una opción; las dimensiones se combinan con AND. Mostrar filtros activos, eliminación individual, limpieza conjunta y estados sin resultados. Al regresar de una ficha, conservar búsqueda, filtros y, cuando sea viable, desplazamiento.

Las tarjetas deben ser concisas y tener acciones reales. Usar imágenes e iconos cuando aporten valor; no son obligatorios. Crear páginas de detalle solo cuando el contenido necesite contexto. Cada contenido con ficha propia tendrá una URL individual.

Estas funciones describen el alcance previsto: implementarlas progresivamente cuando la tarea lo requiera, sin afirmar que ya existen ni desarrollarlas todas al recibir un cambio puntual.

## Contenidos auténticos

- Incorporar exclusivamente materiales reales facilitados o autorizados por Mercedes.
- No inventar juegos, prompts, documentos, proyectos, publicaciones sociales, biografía, fotografías, perfiles ni datos de contacto para rellenar la web.
- No asumir acceso a archivos de otros chats. Pedir únicamente el material que falte para la tarea concreta.
- Mantener los datos de prueba aislados del contenido público; nunca presentarlos como materiales reales.
- No importar a la web notas privadas o información de terceros encontrada en Notion.
- Conservar el contenido y funcionamiento de los juegos proporcionados, salvo que Mercedes solicite modificarlos. Guardar cada juego y sus dependencias en su propia subcarpeta de `juegos/`.

## Identidad visual y experiencia

Estilo aprobado: **Editorial Sketch Notebook con minimalismo funcional**, editorial, creativo, profesional, contemporáneo y ligeramente femenino. Evitar infantilización, collage kraft excesivo, efectos llamativos y adornos sin función. No simular la escritura personal de Mercedes.

Mantener Fraunces para títulos editoriales e Inter para cuerpo e interfaz. Paleta:

| Uso | Color |
| --- | --- |
| Acento principal · Chinese Orange | `#EF713F` |
| Bergamot | `#E9C277` |
| Lavender | `#BEABD9` |
| Fondo · Warm Cream | `#FFFAF4` |
| Texto y navegación · Deep Ink | `#302A35` |
| Tarjetas y superficies · White | `#FFFFFF` |

Resolver tamaños, espaciados, sombras y bordes con criterio, sin pedir aprobación para cada detalle menor. Asegurar contraste, foco visible, navegación por teclado, HTML semántico y respeto a movimiento reducido. Priorizar texto oscuro sobre naranja si el blanco no ofrece contraste suficiente.

Diseñar para escritorio y móvil. La navegación es horizontal en escritorio y plegable en móvil; la búsqueda debe resultar accesible y los filtros móviles podrán desplegarse. Mantener el lenguaje claro y natural y evitar textos publicitarios artificiales.

## Tecnología y mantenimiento

- Continuar sobre este único proyecto, actualmente HTML, CSS y JavaScript estáticos. No reconstruirlo ni migrarlo sin necesidad y autorización.
- El repositorio remoto es `vilaralvarezprofe/vilaralvarezprofe.github.io` y la URL pública es `https://vilaralvarezprofe.github.io/`, en la raíz del sitio de usuario de GitHub Pages. Mantener enlaces relativos para archivos y juegos locales y conservar la compatibilidad con subrutas.
- No introducir servidores, bases de datos, servicios de pago o dependencias complejas innecesarias.
- Al desarrollar el catálogo modular, separar los datos de cada contenido de su presentación para alimentar listados, búsqueda y filtros sin duplicarlos.
- Organizar y optimizar los recursos propios. Evitar cargar juegos pesados en la portada: cargar sus archivos al abrirlos.
- Actualizar `README.md` cuando cambien la estructura, el funcionamiento o la publicación.
- No incluir secretos, credenciales, rutas personales de origen ni archivos ajenos al sitio en los commits.

Quedan fuera de la primera versión: cuentas o registro, datos de alumnado, almacenamiento de calificaciones o progreso, comentarios, valoraciones, subida pública de materiales, panel de administración completo, CMS complejo y actualización automática de redes sociales.

## Entregas y comprobaciones

La hoja de ruta distingue estructura e identidad; funcionalidades; incorporación progresiva de materiales reales; validación y publicación. Conservar lo ya aprobado y no ampliar por iniciativa propia el alcance de una tarea a otra entrega completa. Una petición concreta de Mercedes autoriza realizar ese trabajo sin volver a pedirle la misma aprobación.

Antes de dar un cambio por terminado:

1. Revisar `git status` y el diff para identificar los cambios propios y preservar trabajo ajeno.
2. Ejecutar las comprobaciones proporcionadas al cambio y `git diff --check`. Para cambios de interfaz, comprobar enlaces, funcionamiento, accesibilidad básica y adaptación a móvil cuando las herramientas lo permitan.
3. Resolver los errores detectados. Informar de cualquier comprobación que no se haya podido ejecutar; no afirmar pruebas inexistentes.
4. Completar el commit, el push y la verificación indicados a continuación.
5. Responder brevemente con lo cambiado, las comprobaciones reales y las limitaciones pendientes.

## Commit, push y publicación automáticos

**Cada cambio solicitado y terminado debe quedar versionado en GitHub mediante un commit y un push automáticos.** La autorización de la tarea incluye ambos pasos. Aplicar este flujo al terminar un cambio o conjunto coherente de cambios, incluida la documentación y este archivo.

Cuando Mercedes pida ver una propuesta o maqueta antes de editar el código, preparar la vista previa fuera del repositorio. Ejecutar el flujo de publicación al terminar la implementación autorizada.

- Revisar y añadir explícitamente solo los archivos de la tarea. No incluir cambios ajenos ni crear commits vacíos. Un commit representa un cambio terminado, no cada edición intermedia de un archivo.
- Usar mensajes de commit claros y descriptivos, preferentemente en español.
- El flujo actual autoriza subir los cambios solicitados a `origin/main`, la rama de publicación. Para entregas amplias o experimentos que necesiten revisión, aislar el trabajo en una rama `codex/` y usar una PR en borrador cuando corresponda; subir esa rama no equivale a integrarla.
- No usar `push --force`, reescribir historial ni descartar cambios ajenos. Ante un rechazo del remoto, revisar las diferencias y resolverlo sin sobrescribir trabajo.
- Si el entorno exige permisos técnicos para ejecutar Git o acceder a la red, seguir ese mecanismo. Si el commit, push o despliegue falla, informar de lo que quedó realizado y del bloqueo real.
- Verificar que el identificador de `HEAD` coincide con el de la rama remota, consultado directamente con `git ls-remote`. Indicar el commit en la respuesta final.
- **La publicación de esta web en GitHub Pages y sus actualizaciones desde `main` están autorizadas.** Una vez configurado Pages, los cambios subidos a la rama de publicación pueden desplegarse automáticamente; no volver a pedir autorización para cada actualización solicitada de esta misma web.
- Cuando el cambio afecte a la web publicada, comprobar que GitHub Pages ya sirve la versión actualizada de las páginas o archivos afectados. Compartir la URL pública cuando corresponda. Si el commit está subido y Pages aún sirve la versión anterior, informar del estado del despliegue.
- Esta autorización no incluye comprar dominios, contratar servicios, cambiar la visibilidad del repositorio ni publicar materiales no autorizados.
