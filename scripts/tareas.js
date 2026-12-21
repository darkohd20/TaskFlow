let tareas = [];
let siguienteId = 1;

const buscador = document.getElementById("buscador");
let filtroActual = "todas";

const listaTareas = document.getElementById("lista-tareas");
const plantilla = document.getElementById("plantilla-tarea");
const mensajeSinTareas = document.getElementById("sin-tareas");
const contadorPendientes = document.getElementById("contador-pendientes");
const contadorCompletadas = document.getElementById("contador-completadas");

const nombresPrioridad = {
    baja: "Baja",
    media: "Media",
    alta: "Alta"
};

function crearTarea(titulo, descripcion, prioridad) {

    const tarea = {
        id: siguienteId,
        titulo: titulo,
        descripcion: descripcion,
        prioridad: prioridad,
        fecha: new Date().toISOString(),
        completada: false
    };

    tareas.push(tarea);
    siguienteId++;

}

function crearTarjeta(tarea) {

    const modelo = plantilla.content.querySelector("article");
    const tarjeta = modelo.cloneNode(true);

    const etiqueta = tarjeta.querySelector(".prioridad");
    const fecha = tarjeta.querySelector(".fecha");
    const botonCompletar = tarjeta.querySelector(".btn-completar");

    tarjeta.querySelector("h3").textContent = tarea.titulo;
    tarjeta.querySelector(".descripcion").textContent = tarea.descripcion;

    etiqueta.textContent = nombresPrioridad[tarea.prioridad];
    etiqueta.classList.add(tarea.prioridad);

    fecha.textContent = new Date(tarea.fecha).toLocaleDateString("es-ES");

    if (tarea.completada) {

        tarjeta.classList.add("completada");
        tarjeta.querySelector(".estado").textContent = "Completada";
        botonCompletar.textContent = "Reabrir";

    }

    botonCompletar.addEventListener("click", function () {

        tarea.completada = !tarea.completada;

        guardarDatos();
        mostrarTareas();

    });

    const botonEditar = tarjeta.querySelector(".btn-editar");
    const botonEliminar = tarjeta.querySelector(".btn-eliminar");

    botonEditar.addEventListener("click", function () {

        abrirFormulario(tarea);

    });

    botonEliminar.addEventListener("click", function () {

        eliminarTarea(tarea);

    });

    return tarjeta;

}

function cumpleFiltro(tarea) {

    if (filtroActual === "pendientes") {
        return tarea.completada === false;
    }

    if (filtroActual === "completadas") {
        return tarea.completada === true;
    }

    if (filtroActual === "prioridad-alta") {
        return tarea.prioridad === "alta";
    }

    return true;

}

function mostrarTareas() {

    const busqueda = buscador.value.trim().toLowerCase();

    let completadas = 0;

    listaTareas.textContent = "";

    for (let i = 0; i < tareas.length; i++) {

        const tarea = tareas[i];
        const titulo = tarea.titulo.toLowerCase();

        if (tarea.completada) {
            completadas++;
        }

        if (cumpleFiltro(tarea) && titulo.includes(busqueda)) {

            const tarjeta = crearTarjeta(tarea);
            listaTareas.appendChild(tarjeta);

        }

    }

    contadorCompletadas.textContent = completadas;
    contadorPendientes.textContent = tareas.length - completadas;

    if (tareas.length === 0) {

        mensajeSinTareas.textContent = "Todavía no tienes tareas registradas.";

    } else if (busqueda !== "") {

        mensajeSinTareas.textContent = "No hay resultados para esa búsqueda en este filtro.";

    } else {

        mensajeSinTareas.textContent = "No hay tareas en este filtro.";

    }

    mensajeSinTareas.hidden = listaTareas.children.length > 0;

}

function eliminarTarea(tarea) {

    const confirmar = confirm('¿Quieres eliminar la tarea "' + tarea.titulo + '"?');

    if (confirmar === false) {
        return;
    }

    for (let i = 0; i < tareas.length; i++) {

        if (tareas[i].id === tarea.id) {

            tareas.splice(i, 1);

            guardarDatos();
            mostrarTareas();

            return;

        }

    }

}
