# TaskFlow

TaskFlow es una aplicación web para organizar tareas por estado y prioridad. Está hecha con HTML5, CSS3 y JavaScript, sin frameworks ni librerías externas.

## Cómo ejecutar el proyecto

1. Descomprime el ZIP y abre en Visual Studio Code la carpeta que contiene `views`, `styles` y `scripts`.
2. Instala la extensión **Live Server** si aún no la tienes.
3. Haz clic derecho en `views/index.html` y selecciona **Open with Live Server**.

También puedes usar Python 3. Desde la misma carpeta, ejecuta `python -m http.server 8000 --bind 127.0.0.1` y abre [TaskFlow](http://127.0.0.1:8000/views/index.html).

## Uso

- Selecciona **+ Nueva tarea**, escribe un título y elige una prioridad. La descripción es opcional. Cada tarea empieza como pendiente y recibe una fecha de creación.
- Desde la tarjeta puedes editar la tarea, completarla, volver a abrirla o eliminarla. La aplicación pide confirmación antes de eliminarla.
- Puedes combinar la búsqueda por título con los filtros de estado o de prioridad alta. Los contadores muestran los totales del tablero, incluso cuando hay un filtro activo.

## Decisiones técnicas

- Un mismo formulario permite crear y editar tareas para reutilizar la validación del título.
- Una plantilla HTML define la estructura de las tarjetas. Al filtrar, solo cambia lo que se muestra en pantalla y se conserva la lista completa.
- CSS Grid distribuye las tarjetas en una, dos o tres columnas según el ancho de la pantalla.
- `localStorage` guarda las tareas y el siguiente identificador después de cada cambio. Así se conservan los datos al recargar y se evita reutilizar el identificador de una tarea eliminada.

Los datos se guardan en el navegador. Para volver a ver tus tareas, usa el mismo perfil y la misma dirección local, incluido el puerto. Si borras los datos del sitio, se perderán las tareas.
