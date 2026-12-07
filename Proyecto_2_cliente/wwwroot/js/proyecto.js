document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("modalAgregarProyecto");

    if (modal) {
        modal.addEventListener("show.bs.modal", function () {
            cargarEstadosProyecto();
            cargarResponsables();
        });
    }

    const formulario = document.getElementById("formAgregarProyecto");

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

    try {

        const response = await fetch("/Proyecto/InsertarProyecto", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "RequestVerificationToken":
                    document.querySelector(
                        '#formAgregarProyecto input[name="__RequestVerificationToken"]'
                    ).value
            },

            body: JSON.stringify(proyecto)

        });

        if (!response.ok)
            throw new Error("Error al guardar");

        const resultado = await response.json();

        if (resultado.success) {

            alert("Proyecto registrado correctamente");

            location.reload();

        } else {

            alert("No se pudo registrar el proyecto");

        }

    } catch (error) {

        console.error(error);
        alert("Error al registrar el proyecto");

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