let listaUsuarios = [];

document.addEventListener("DOMContentLoaded", function () {

    cargarUsuarios();

    document.getElementById("btnNuevoUsuario")
        .addEventListener("click", nuevoUsuario);

    document.getElementById("formUsuario")
        .addEventListener("submit", guardarUsuario);

});




async function cargarUsuarios() {

    const tabla = document.getElementById("tablaUsuarios");

    try {

        const response = await fetch(
            "/Usuario/ObtenerUsuarios"
        );

        if (!response.ok)
            throw new Error("Error al obtener usuarios");

        listaUsuarios = await response.json();

        tabla.innerHTML = "";

        listaUsuarios.forEach(usuario => {

            const fila = document.createElement("tr");

            const columnas = [

                usuario.id_usuario,
                usuario.nombre_usuario,
                usuario.email_usuario,
                formatearFecha(usuario.fecha_registro),
                usuario.rol?.nombre_rol ?? ""

            ];

            columnas.forEach(valor => {

                const celda = document.createElement("td");

                celda.textContent = valor ?? "";

                fila.appendChild(celda);

            });


       

            const estado = document.createElement("td");

            const badge = document.createElement("span");

            badge.className = usuario.activo
                ? "badge bg-success"
                : "badge bg-danger";

            badge.textContent = usuario.activo
                ? "Activo"
                : "Inactivo";

            estado.appendChild(badge);

            fila.appendChild(estado);


   

            const acciones = document.createElement("td");

            const btnEditar = document.createElement("button");

            btnEditar.type = "button";
            btnEditar.className = "btn btn-warning btn-sm me-1";
            btnEditar.textContent = "Editar";

            btnEditar.addEventListener("click", function () {

                editarUsuario(usuario.id_usuario);

            });


            const btnEliminar = document.createElement("button");

            btnEliminar.type = "button";
            btnEliminar.className = "btn btn-danger btn-sm";
            btnEliminar.textContent = "Eliminar";

            btnEliminar.addEventListener("click", function () {

                eliminarUsuario(usuario.id_usuario);

            });

            acciones.appendChild(btnEditar);
            acciones.appendChild(btnEliminar);

            fila.appendChild(acciones);

            tabla.appendChild(fila);

        });


        if (listaUsuarios.length === 0) {

            tabla.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">
                        No hay usuarios registrados
                    </td>
                </tr>
            `;

        }

    } catch (error) {

        console.error(error);

        tabla.innerHTML = `
            <tr>
                <td colspan="7"
                    class="text-center text-danger">
                    Error al cargar los usuarios
                </td>
            </tr>
        `;

    }
}




async function cargarRoles() {

    const select = document.getElementById("id_rol");

    const response = await fetch(
        "/Catalog/ObtenerRoles"
    );

    if (!response.ok)
        throw new Error("Error al obtener roles");

    const roles = await response.json();

    select.innerHTML =
        '<option value="">Seleccione un rol</option>';

    roles.forEach(rol => {

        const option = document.createElement("option");

        option.value = rol.id_rol;
        option.textContent = rol.nombre_rol;

        select.appendChild(option);

    });
}




async function nuevoUsuario() {

    document.getElementById("formUsuario").reset();

    document.getElementById("id_usuario").value = 0;

    document.getElementById("tituloModalUsuario")
        .textContent = "Agregar usuario";

    document.getElementById("btnGuardarUsuario")
        .textContent = "Guardar usuario";

    document.getElementById("contrasennia")
        .required = true;

    document.getElementById("mensajeContrasennia")
        .textContent = "La contraseña es obligatoria.";

    document.getElementById("activo").checked = true;

    // El estado no se modifica al crear.

    document.getElementById("contenedorEstado")
        .classList.add("d-none");

    try {

        await cargarRoles();

        bootstrap.Modal.getOrCreateInstance(
            document.getElementById("modalUsuario")
        ).show();

    } catch (error) {

        console.error(error);

        alert("No se pudieron cargar los roles");

    }
}




async function editarUsuario(id) {

    const usuario = listaUsuarios.find(
        u => u.id_usuario === id
    );

    if (!usuario)
        return;

    document.getElementById("formUsuario").reset();

    document.getElementById("tituloModalUsuario")
        .textContent = "Editar usuario";

    document.getElementById("btnGuardarUsuario")
        .textContent = "Actualizar usuario";

    document.getElementById("id_usuario").value =
        usuario.id_usuario;

    document.getElementById("nombre_usuario").value =
        usuario.nombre_usuario;

    document.getElementById("email_usuario").value =
        usuario.email_usuario;

    document.getElementById("activo").checked =
        usuario.activo;



    document.getElementById("contrasennia").value = "";

    document.getElementById("contrasennia")
        .required = false;

    document.getElementById("mensajeContrasennia")
        .textContent =
        "Dejar vacío para conservar la contraseña actual.";

    document.getElementById("contenedorEstado")
        .classList.remove("d-none");

    try {

        await cargarRoles();

        document.getElementById("id_rol").value =
            usuario.rol?.id_rol ?? "";

        bootstrap.Modal.getOrCreateInstance(
            document.getElementById("modalUsuario")
        ).show();

    } catch (error) {

        console.error(error);

        alert("No se pudieron cargar los roles");

    }
}




async function guardarUsuario(e) {

    e.preventDefault();

    const idUsuario = Number(
        document.getElementById("id_usuario").value
    );

    const esNuevo = idUsuario === 0;

    const contrasennia =
        document.getElementById("contrasennia").value;

    const usuario = {

        id_usuario: idUsuario,

        nombre_usuario:
            document.getElementById("nombre_usuario")
                .value.trim(),

        email_usuario:
            document.getElementById("email_usuario")
                .value.trim(),

        contrasennia:
            contrasennia || null,

        activo:
            document.getElementById("activo").checked,

        rol: {

            id_rol:
                Number(document.getElementById("id_rol").value)

        }

    };

    const url = esNuevo
        ? "/Usuario/InsertarUsuario"
        : "/Usuario/ActualizarUsuario";

    const metodo = esNuevo ? "POST" : "PUT";

    const boton =
        document.getElementById("btnGuardarUsuario");

    boton.disabled = true;

    try {

        const response = await fetch(url, {

            method: metodo,

            headers: {

                "Content-Type": "application/json",

                "RequestVerificationToken":
                    obtenerTokenAntiforgery()

            },

            body: JSON.stringify(usuario)

        });

        if (!response.ok)
            throw new Error("Error en la operación");

        const resultado = await response.json();

        if (resultado.success) {

            alert(esNuevo
                ? "Usuario registrado correctamente"
                : "Usuario actualizado correctamente");

            bootstrap.Modal.getInstance(
                document.getElementById("modalUsuario")
            ).hide();

            document.getElementById("formUsuario").reset();

            await cargarUsuarios();

        } else {

            alert("No se pudo guardar el usuario");

        }

    } catch (error) {

        console.error(error);

        alert("Error al guardar el usuario");

    } finally {

        boton.disabled = false;

    }
}




async function eliminarUsuario(id) {

    if (!confirm("¿Está seguro de eliminar este usuario?"))
        return;

    try {

        const response = await fetch(
            `/Usuario/EliminarUsuario?id_usuario=${id}`, {

                method: "DELETE",

                headers: {

                    "RequestVerificationToken":
                        obtenerTokenAntiforgery()

                }
            });

        if (!response.ok)
            throw new Error("Error al eliminar usuario");

        const resultado = await response.json();

        if (resultado.success) {

            alert("Usuario eliminado correctamente");

            await cargarUsuarios();

        } else {

            alert("No se pudo eliminar el usuario");

        }

    } catch (error) {

        console.error(error);

        alert("Error al eliminar el usuario");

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
        '#formUsuario input[name="__RequestVerificationToken"]'
    );

    if (!token)
        throw new Error("No se encontró el token antiforgery");

    return token.value;
}