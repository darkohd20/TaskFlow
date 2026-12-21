const claveStorage = "taskflow.datos";
let guardadoActivo = true;

function cargarDatos() {

    try {

        const texto = localStorage.getItem(claveStorage);

        if (texto === null) {
            return;
        }

        const datos = JSON.parse(texto);

        if (Array.isArray(datos.tareas) && Number.isInteger(datos.siguienteId)) {

            tareas = datos.tareas;
            siguienteId = datos.siguienteId;

            return;

        }

    } catch (error) {

        console.error(error);

    }

    guardadoActivo = false;

    alert("No se pudieron leer tus tareas. Los cambios de esta sesión no se guardarán.");

}

function guardarDatos() {

    if (guardadoActivo === false) {
        return;
    }

    const datos = {
        tareas: tareas,
        siguienteId: siguienteId
    };

    try {

        localStorage.setItem(claveStorage, JSON.stringify(datos));

    } catch (error) {

        alert("No se pudieron guardar los cambios. Podrías perderlos al recargar.");

    }

}