const modal = document.getElementById("modal-tarea");
const formulario = document.getElementById("form-tarea");
const campoTitulo = document.getElementById("titulo");
const campoDescripcion = document.getElementById("descripcion");
const campoPrioridad = document.getElementById("prioridad");
const mensajeError = document.getElementById("mensaje-error");
const tituloModal = document.getElementById("titulo-modal");
const botonGuardar = document.getElementById("btn-guardar");

let tareaEnEdicion = null;

function abrirFormulario(tarea) {

    tareaEnEdicion = tarea;

    formulario.reset();
    mensajeError.textContent = "";

    if (tarea === null) {

        tituloModal.textContent = "Nueva tarea";
        botonGuardar.textContent = "Guardar tarea";

    } else {

        tituloModal.textContent = "Editar tarea";
        botonGuardar.textContent = "Guardar cambios";

        campoTitulo.value = tarea.titulo;
        campoDescripcion.value = tarea.descripcion;
        campoPrioridad.value = tarea.prioridad;

    }

    modal.showModal();
    campoTitulo.focus();

}

function cerrarFormulario() {

    modal.close();

}

function guardarTarea(evento) {

    evento.preventDefault();

    const titulo = campoTitulo.value.trim();
    const descripcion = campoDescripcion.value.trim();
    const prioridad = campoPrioridad.value;

    if (titulo === "") {

        mensajeError.textContent = "Escribe un título para la tarea.";
        campoTitulo.focus();

        return;

    }

    if (tareaEnEdicion === null) {

        crearTarea(titulo, descripcion, prioridad);

    } else {

        tareaEnEdicion.titulo = titulo;
        tareaEnEdicion.descripcion = descripcion;
        tareaEnEdicion.prioridad = prioridad;

    }

    guardarDatos();
    mostrarTareas();
    cerrarFormulario();

}

document.getElementById("btn-nueva-tarea").addEventListener("click", function () {

    abrirFormulario(null);

});

document.getElementById("btn-cerrar").addEventListener("click", cerrarFormulario);

document.getElementById("btn-cancelar").addEventListener("click", cerrarFormulario);

campoTitulo.addEventListener("input", function () {

    mensajeError.textContent = "";

});

formulario.addEventListener("submit", guardarTarea);

const botonesFiltro = document.querySelectorAll(".filtro");

function cambiarFiltro(evento) {

    const botonAnterior = document.getElementById(filtroActual);
    const botonNuevo = evento.currentTarget;

    botonAnterior.classList.remove("activo");
    botonAnterior.setAttribute("aria-pressed", "false");

    botonNuevo.classList.add("activo");
    botonNuevo.setAttribute("aria-pressed", "true");

    filtroActual = botonNuevo.id;

    mostrarTareas();

}

for (let i = 0; i < botonesFiltro.length; i++) {

    botonesFiltro[i].addEventListener("click", cambiarFiltro);

}

buscador.addEventListener("input", mostrarTareas);

cargarDatos();
mostrarTareas();