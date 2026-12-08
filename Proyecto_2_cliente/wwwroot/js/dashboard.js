document.addEventListener("DOMContentLoaded", function () {

    cargarIndicadores();

});


async function cargarIndicadores() {

    try {

        const response = await fetch(
            "/Home/ObtenerIndicadores"
        );

        if (response.status === 401) {

            window.location.href = "/Auth/Login";
            return;

        }

        if (!response.ok)
            throw new Error("Error al obtener indicadores");

        const datos = await response.json();

        document.getElementById("proyectosActivos")
            .textContent = datos.proyectosActivos;

        document.getElementById("proyectosCerrados")
            .textContent = datos.proyectosCerrados;

        document.getElementById("totalTareas")
            .textContent = datos.totalTareas;

        document.getElementById("misTareas")
            .textContent = datos.misTareas;

        pintarEstados(
            datos.tareasPorEstado,
            datos.totalTareas
        );

    } catch (error) {

        console.error(error);

        document.getElementById("contenedorEstados")
            .textContent = "Error al cargar los indicadores";

    }
}


function pintarEstados(estados, totalTareas) {

    const contenedor = document.getElementById(
        "contenedorEstados"
    );

    contenedor.innerHTML = "";

    if (estados.length === 0) {

        contenedor.textContent =
            "No hay tareas registradas";

        return;
    }

    const colores = [
        "bg-primary",
        "bg-warning",
        "bg-success",
        "bg-danger",
        "bg-info",
        "bg-secondary"
    ];

    estados.forEach((estado, index) => {

        const porcentaje = totalTareas > 0
            ? (estado.cantidad / totalTareas) * 100
            : 0;

        const bloque = document.createElement("div");

        bloque.className = "mb-4";

        const encabezado = document.createElement("div");

        encabezado.className =
            "d-flex justify-content-between mb-2";

        const nombre = document.createElement("strong");

        nombre.textContent = estado.estado;

        const cantidad = document.createElement("span");

        cantidad.textContent =
            `${estado.cantidad} tareas (${porcentaje.toFixed(1)}%)`;

        encabezado.appendChild(nombre);
        encabezado.appendChild(cantidad);

        const progreso = document.createElement("div");

        progreso.className = "progress";

        progreso.style.height = "20px";

        const barra = document.createElement("div");

        barra.className =
            `progress-bar ${colores[index % colores.length]}`;

        barra.style.width = `${porcentaje}%`;

        progreso.appendChild(barra);

        bloque.appendChild(encabezado);
        bloque.appendChild(progreso);

        contenedor.appendChild(bloque);

    });
}