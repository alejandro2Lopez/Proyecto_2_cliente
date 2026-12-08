using Microsoft.AspNetCore.Mvc;
using Proyecto_2_cliente.Services;

namespace Proyecto_2_cliente.Controllers
{
    public class HomeController : Controller
    {
        private readonly ProyectoService _proyectoService;
        private readonly TareaService _tareaService;

        public HomeController(
            ProyectoService proyectoService,
            TareaService tareaService)
        {
            _proyectoService = proyectoService;
            _tareaService = tareaService;
        }

        public IActionResult Index()
        {
            if (string.IsNullOrEmpty(
                HttpContext.Session.GetString("Token")))
            {
                return RedirectToAction("Login", "Auth");
            }

            return View();
        }

        [HttpGet]
        public async Task<IActionResult> ObtenerIndicadores()
        {
            string? token =
                HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (!int.TryParse(
                HttpContext.Session.GetString("IdUsuario"),
                out int idUsuario))
            {
                return Unauthorized();
            }

            var proyectos = await _proyectoService
                .ObtenerProyectos(token);

            var tareas = await _tareaService
                .ObtenerTareas(token);

            int proyectosActivos = proyectos.Count(p =>
                string.Equals(
                    p.nombre_estado?.Trim(),
                    "Activo",
                    StringComparison.OrdinalIgnoreCase));

            int proyectosCerrados = proyectos.Count(p =>
                string.Equals(
                    p.nombre_estado?.Trim(),
                    "Cerrado",
                    StringComparison.OrdinalIgnoreCase));

            int misTareas = tareas.Count(t =>
                t.id_asignado == idUsuario);

            var tareasPorEstado = tareas
                .GroupBy(t => new
                {
                    t.id_estado,
                    t.nombre_estado
                })
                .Select(g => new
                {
                    estado = g.Key.nombre_estado,
                    cantidad = g.Count()
                })
                .ToList();

            return Json(new
            {
                proyectosActivos = proyectosActivos,
                proyectosCerrados = proyectosCerrados,
                totalProyectos = proyectos.Count,
                totalTareas = tareas.Count,
                misTareas = misTareas,
                tareasPorEstado = tareasPorEstado
            });
        }
    }
}