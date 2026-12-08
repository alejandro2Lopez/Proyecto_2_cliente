let listaTareas = [];
let esAdmin = false;


document.addEventListener("DOMContentLoaded", function () {

    esAdmin = document.getElementById(
        "contenedorTareas"
    ).dataset.admin === "true";

    cargarProyectos();

    document.getElementById("filtroProyecto")
        .addEventListener("change", cargarTareas);

    document.getElementById("formTarea")
        .addEventListener("submit", guardarTarea);

});




async function cargarProyectos() {

    try {

        const response = await fetch(
            "/Proyecto/ObtenerProyectos"
        );

        if (!response.ok)
            throw new Error("Error al obtener proyectos");

        const proyectos = await response.json();

        const select =
            document.getElementById("filtroProyecto");

        select.innerHTML =
            '<option value="">Seleccione un proyecto</option>';

        proyectos.forEach(proyecto => {

            const option = document.createElement("option");

            option.value = proyecto.id_proyecto;
            option.textContent = proyecto.nombre_proyecto;

            select.appendChild(option);

        });

    } catch (error) {

        console.error(error);
        alert("No se pudieron cargar los proyectos");

    }
}




async function cargarTareas() {

    const idProyecto =
        document.getElementById("filtroProyecto").value;

    const tabla =
        document.getElementById("tablaTareas");

    const boton =
        document.getElementById("btnNuevaTarea");

    listaTareas = [];

    if (boton)
        boton.disabled = !idProyecto;

    if (!idProyecto) {

        tabla.innerHTML = `
            <tr>
                <td colspan="9" class="text-center">
                    Seleccione un proyecto
                </td>
            </tr>
        `;

        return;
    }

    tabla.innerHTML = `
        <tr>
            <td colspan="9" class="text-center">
                Cargando tareas...
            </td>
        </tr>
    `;

    try {

        const response = await fetch(
            `/Tarea/ObtenerTareas?id_proyecto=${idProyecto}`
        );

        if (!response.ok)
            throw new Error("Error al obtener tareas");

        const tareas = await response.json();

 
        if (document.getElementById(
            "filtroProyecto").value !== idProyecto)
            return;

        listaTareas = tareas;

        tabla.innerHTML = "";

        tareas.forEach(tarea => {

            const fila = document.createElement("tr");

            const columnas = [

                tarea.id_tarea,
                tarea.titulo_tarea,
                tarea.descripcion_tarea,
                tarea.nombre_usuario,
                formatearFecha(tarea.fecha_creacion),
                formatearFecha(tarea.fecha_vencimiento),
                tarea.nombre_prioridad,
                tarea.nombre_estado

            ];

            columnas.forEach(valor => {

                const celda = document.createElement("td");

                celda.textContent = valor ?? "";

                fila.appendChild(celda);

            });

            const acciones = document.createElement("td");

            acciones.innerHTML = `
                <button type="button"
                        class="btn btn-warning btn-sm"
                        onclick="editarTarea(${Number(tarea.id_tarea)})">
                    Editar
                </button>
            `;

            if (esAdmin) {

                acciones.innerHTML += `
                    <button type="button"
                            class="btn btn-danger btn-sm"
                            onclick="eliminarTarea(${Number(tarea.id_tarea)})">
                        Eliminar
                    </button>
                `;
            }

            fila.appendChild(acciones);
            tabla.appendChild(fila);

        });

        if (tareas.length === 0) {

            tabla.innerHTML = `
                <tr>
                    <td colspan="9" class="text-center">
                        No hay tareas registradas
                    </td>
                </tr>
            `;
        }

    } catch (error) {

        console.error(error);

        if (document.getElementById(
            "filtroProyecto").value !== idProyecto)
            return;

        tabla.innerHTML = `
            <tr>
                <td colspan="9" class="text-center text-danger">
                    Error al cargar las tareas
                </td>
            </tr>
        `;
    }
}




async function cargarCatalogo(
    url, idSelect, idCampo, nombreCampo, mensaje
) {

    const select = document.getElementById(idSelect);

    select.innerHTML = "";

    const inicial = document.createElement("option");

    inicial.value = "";
    inicial.textContent = mensaje;

    select.appendChild(inicial);

    const response = await fetch(url);

    if (!response.ok)
        throw new Error("Error al cargar catálogo");

    const datos = await response.json();

    datos.forEach(item => {

        const option = document.createElement("option");

        option.value = item[idCampo];
        option.textContent = item[nombreCampo];

        select.appendChild(option);

    });
}


async function cargarEstadosTarea() {

    await cargarCatalogo(
        "/Catalog/ObtenerEstadosTarea",
        "id_estado",
        "id_estado",
        "nombre_estado",
        "Seleccione un estado"
    );
}


async function cargarPrioridades() {

    await cargarCatalogo(
        "/Catalog/ObtenerPrioridades",
        "id_prioridad",
        "id_prioridad",
        "nombre_prioridad",
        "Seleccione una prioridad"
    );
}


async function cargarUsuarios() {

    await cargarCatalogo(
        "/Catalog/ObtenerResponsables",
        "id_asignado",
        "id_usuario",
        "nombre_usuario",
        "Seleccione un usuario"
    );
}


async function nuevaTarea() {

    if (!esAdmin)
        return;

    const idProyecto =
        document.getElementById("filtroProyecto").value;

    if (!idProyecto) {

        alert("Debe seleccionar un proyecto");
        return;
    }

    document.getElementById("formTarea").reset();

    document.getElementById("id_tarea").value = 0;

    document.getElementById("tituloModalTarea")
        .textContent = "Agregar tarea";

    document.getElementById("btnGuardarTarea")
        .textContent = "Guardar tarea";

    bloquearCampos(false);

    try {

        await Promise.all([

            cargarEstadosTarea(),
            cargarPrioridades(),
            cargarUsuarios()

        ]);

        bootstrap.Modal.getOrCreateInstance(
            document.getElementById("modalTarea")
        ).show();

    } catch (error) {

        console.error(error);
        alert("No se pudieron cargar los catálogos");

    }
}




async function editarTarea(id) {

    const tarea = listaTareas.find(
        t => t.id_tarea === id
    );

    if (!tarea)
        return;

    document.getElementById("formTarea").reset();

    document.getElementById("tituloModalTarea")
        .textContent = "Editar tarea";

    document.getElementById("btnGuardarTarea")
        .textContent = "Actualizar tarea";

    document.getElementById("id_tarea").value =
        tarea.id_tarea;

    document.getElementById("titulo_tarea").value =
        tarea.titulo_tarea ?? "";

    document.getElementById("descripcion_tarea").value =
        tarea.descripcion_tarea ?? "";

    document.getElementById("fecha_vencimiento").value =
        tarea.fecha_vencimiento?.substring(0, 10) || "";

    bloquearCampos(true);

    try {

        await Promise.all([
            cargarEstadosTarea(),
            cargarPrioridades()
        ]);

    

        const selectUsuario =
            document.getElementById("id_asignado");

        selectUsuario.innerHTML = "";

        const option = document.createElement("option");

        option.value = tarea.id_asignado;
        option.textContent = tarea.nombre_usuario ?? "";

        selectUsuario.appendChild(option);

        document.getElementById("id_estado").value =
            tarea.id_estado;

        document.getElementById("id_prioridad").value =
            tarea.id_prioridad;

        bootstrap.Modal.getOrCreateInstance(
            document.getElementById("modalTarea")
        ).show();

    } catch (error) {

        console.error(error);
        alert("No se pudieron cargar los catálogos");

    }
}




function bloquearCampos(bloquear) {

    document.getElementById("titulo_tarea")
        .disabled = bloquear;

    document.getElementById("descripcion_tarea")
        .disabled = bloquear;

    document.getElementById("id_asignado")
        .disabled = bloquear;

    document.getElementById("fecha_vencimiento")
        .disabled = bloquear;
}




async function guardarTarea(e) {

    e.preventDefault();

    const idTarea = Number(
        document.getElementById("id_tarea").value
    );

    const esNueva = idTarea === 0;

    let tarea;

    if (esNueva) {

        tarea = {

            id_proyecto:
                Number(document.getElementById(
                    "filtroProyecto").value),

            titulo_tarea:
                document.getElementById(
                    "titulo_tarea").value,

            descripcion_tarea:
                document.getElementById(
                    "descripcion_tarea").value,

            id_asignado:
                Number(document.getElementById(
                    "id_asignado").value),

            fecha_vencimiento:
                document.getElementById(
                    "fecha_vencimiento").value || null,

            id_estado:
                Number(document.getElementById(
                    "id_estado").value),

            id_prioridad:
                Number(document.getElementById(
                    "id_prioridad").value)

        };

    } else {

        tarea = {

            id_tarea: idTarea,

            id_estado:
                Number(document.getElementById(
                    "id_estado").value),

            id_prioridad:
                Number(document.getElementById(
                    "id_prioridad").value)

        };
    }

    const url = esNueva
        ? "/Tarea/InsertarTarea"
        : "/Tarea/ActualizarTarea";

    const metodo = esNueva ? "POST" : "PUT";

    const boton =
        document.getElementById("btnGuardarTarea");

    boton.disabled = true;

    try {

        const response = await fetch(url, {

            method: metodo,

            headers: {

                "Content-Type": "application/json",

                "RequestVerificationToken":
                    obtenerTokenAntiforgery()

            },

            body: JSON.stringify(tarea)

        });

        if (!response.ok)
            throw new Error("Error en la operación");

        const resultado = await response.json();

        if (resultado.success) {

            alert(esNueva
                ? "Tarea registrada correctamente"
                : "Tarea actualizada correctamente");

            bootstrap.Modal.getInstance(
                document.getElementById("modalTarea")
            ).hide();

            await cargarTareas();

        } else {

            alert("No se pudo guardar la tarea");

        }

    } catch (error) {

        console.error(error);
        alert("Error al guardar la tarea");

    } finally {

        boton.disabled = false;

    }
}



async function eliminarTarea(id) {

    if (!esAdmin)
        return;

    if (!confirm("¿Está seguro de eliminar esta tarea?"))
        return;

    try {

        const response = await fetch(
            `/Tarea/EliminarTarea?id_tarea=${id}`, {

            method: "DELETE",

            headers: {

                "RequestVerificationToken":
                    obtenerTokenAntiforgery()

            }

        });

        if (!response.ok)
            throw new Error("Error al eliminar tarea");

        const resultado = await response.json();

        if (resultado.success) {

            alert("Tarea eliminada correctamente");

            await cargarTareas();

        } else {

            alert("No se pudo eliminar la tarea");

        }

    } catch (error) {

        console.error(error);
        alert("Error al eliminar la tarea");

    }
}




function formatearFecha(fecha) {

    if (!fecha)
        return "Sin definir";

    const [anio, mes, dia] =
        fecha.substring(0, 10).split("-");

    return `${dia}/${mes}/${anio}`;
}




function obtenerTokenAntiforgery() {

    const token = document.querySelector(
        '#formTarea input[name="__RequestVerificationToken"]'
    );

    if (!token)
        throw new Error("No se encontró el token antiforgery");

    return token.value;
}