let listaProyectos = [];
document.addEventListener("DOMContentLoaded", function () {

    cargarProyectos();

    const formulario = document.getElementById(
        "formAgregarProyecto"
    );

    if (formulario) {
        formulario.addEventListener("submit", guardarProyecto);
    }

});



async function cargarEstadosProyecto() {

    const select = document.getElementById("fk_id_estado");

    try {

        const response = await fetch(
            "/Catalog/ObtenerEstadosProyecto"
        );

        if (!response.ok)
            throw new Error("Error al obtener estados");

        const estados = await response.json();

        select.innerHTML =
            '<option value="">Seleccione un estado</option>';

        estados.forEach(estado => {

            const option = document.createElement("option");

            option.value = estado.id_estado;
            option.textContent = estado.nombre_estado;

            select.appendChild(option);

        });

    } catch (error) {

        console.error(error);
        alert("No se pudieron cargar los estados");

    }
}



async function guardarProyecto(e) {

    e.preventDefault();

    const proyecto = {

        id_proyecto:
            Number(document.getElementById("id_proyecto").value),

        nombre_proyecto:
            document.getElementById("nombre_proyecto").value,

        descripcion_proyecto:
            document.getElementById("descripcion_proyecto").value,

        fecha_inicio:
            document.getElementById("fecha_inicio").value,

        fecha_fin_estimada:
            document.getElementById("fecha_fin_estimada").value || null,

        fk_id_estado:
            Number(document.getElementById("fk_id_estado").value),

        fk_id_responsable:
            Number(document.getElementById("fk_id_responsable").value)
    };

    const url = proyecto.id_proyecto === 0
        ? "/Proyecto/InsertarProyecto"
        : "/Proyecto/ActualizarProyecto";

    const token = document.querySelector(
        '#formAgregarProyecto input[name="__RequestVerificationToken"]'
    ).value;

    try {

        const response = await fetch(url, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "RequestVerificationToken": token
            },

            body: JSON.stringify(proyecto)
        });

        if (!response.ok)
            throw new Error("Error en la operación");

        const resultado = await response.json();

        if (resultado.success) {

            alert(proyecto.id_proyecto === 0
                ? "Proyecto registrado correctamente"
                : "Proyecto actualizado correctamente");

            bootstrap.Modal.getInstance(
                document.getElementById("modalAgregarProyecto")
            ).hide();

            await cargarProyectos();

        } else {

            alert("No se pudo guardar el proyecto");
        }

    } catch (error) {

        console.error(error);
        alert("Error al guardar el proyecto");
    }
}
async function cargarResponsables() {

    const select = document.getElementById("fk_id_responsable");

    try {

        const response = await fetch(
            "/Catalog/ObtenerResponsables"
        );

        if (!response.ok)
            throw new Error("Error al obtener responsables");

        const usuarios = await response.json();

        select.innerHTML =
            '<option value="">Seleccione un responsable</option>';

        usuarios.forEach(usuario => {

            const option = document.createElement("option");

            option.value = usuario.id_usuario;
            option.textContent = usuario.nombre_usuario;

            select.appendChild(option);

        });

    } catch (error) {

        console.error(error);
        alert("No se pudieron cargar los responsables");

    }
}
async function cargarProyectos() {

    const tabla = document.getElementById("tablaProyectos");

    try {

        const response = await fetch("/Proyecto/ObtenerProyectos");

        if (!response.ok)
            throw new Error("Error al obtener proyectos");

       const proyectos = await response.json();

listaProyectos = proyectos;

        tabla.innerHTML = "";

        proyectos.forEach(proyecto => {

            const fila = document.createElement("tr");

            const columnas = [
                proyecto.id_proyecto,
                proyecto.nombre_proyecto,
                proyecto.descripcion_proyecto,
                formatearFecha(proyecto.fecha_inicio),
                formatearFecha(proyecto.fecha_fin_estimada),
                proyecto.responsable,
                proyecto.nombre_estado
            ];

            columnas.forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor ?? "";
                fila.appendChild(celda);
            });

            const acciones = document.createElement("td");
acciones.innerHTML = `
    <button class="btn btn-warning btn-sm"
        onclick="editarProyecto(${Number(proyecto.id_proyecto)})">
        Editar
    </button>

    <button class="btn btn-danger btn-sm"
        onclick="eliminarProyecto(${Number(proyecto.id_proyecto)})">
        Eliminar
    </button>
`;

            fila.appendChild(acciones);
            tabla.appendChild(fila);

        });

        if (proyectos.length === 0) {

            tabla.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center">
                        No hay proyectos registrados
                    </td>
                </tr>
            `;
        }

    } catch (error) {

        console.error(error);
        alert("No se pudieron cargar los proyectos");

    }
}
function formatearFecha(fecha) {

    if (!fecha)
        return "Sin definir";

    const [anio, mes, dia] = fecha.substring(0, 10).split("-");

    return `${dia}/${mes}/${anio}`;
}
async function editarProyecto(id) {

    const proyecto = listaProyectos.find(
        p => p.id_proyecto === id
    );

    if (!proyecto)
        return;

    document.getElementById("tituloModalProyecto").textContent =
        "Editar proyecto";

    document.getElementById("btnGuardarProyecto").textContent =
        "Actualizar proyecto";

    document.getElementById("id_proyecto").value =
        proyecto.id_proyecto;

    document.getElementById("nombre_proyecto").value =
        proyecto.nombre_proyecto;

    document.getElementById("descripcion_proyecto").value =
        proyecto.descripcion_proyecto;

    document.getElementById("fecha_inicio").value =
        proyecto.fecha_inicio.substring(0, 10);

    document.getElementById("fecha_fin_estimada").value =
        proyecto.fecha_fin_estimada?.substring(0, 10) || "";

    await Promise.all([
        cargarEstadosProyecto(),
        cargarResponsables()
    ]);

    document.getElementById("fk_id_estado").value =
        proyecto.fk_id_estado;

    document.getElementById("fk_id_responsable").value =
        proyecto.fk_id_responsable;

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalAgregarProyecto")
    ).show();
}
async function nuevoProyecto() {

    document.getElementById("formAgregarProyecto").reset();

    document.getElementById("id_proyecto").value = 0;

    document.getElementById("tituloModalProyecto").textContent =
        "Agregar proyecto";

    document.getElementById("btnGuardarProyecto").textContent =
        "Guardar proyecto";

    await Promise.all([
        cargarEstadosProyecto(),
        cargarResponsables()
    ]);

    bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalAgregarProyecto")
    ).show();
}