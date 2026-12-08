using Microsoft.AspNetCore.Mvc;
using Proyecto_2_cliente.Models;
using Proyecto_2_cliente.Services;

namespace Proyecto_2_cliente.Controllers
{
    public class TareaController : Controller
    {
        private readonly TareaService _tareaService;

        public TareaController(TareaService tareaService)
        {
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
        public async Task<IActionResult> ObtenerTareas(int id_proyecto)
        {
            string? token = HttpContext.Session.GetString("Token");
            string? rol = HttpContext.Session.GetString("Rol");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (!int.TryParse(
                HttpContext.Session.GetString("IdUsuario"),
                out int idUsuario))
            {
                return Unauthorized();
            }

            var tareas = await _tareaService
                .ObtenerTareas(id_proyecto, token);

            if (rol != "Administrador")
            {
                tareas = tareas
                    .Where(t => t.id_asignado == idUsuario)
                    .ToList();
            }

            return Json(tareas);
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> InsertarTarea(
            [FromBody] Tarea tarea)
        {
            string? token =
                HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (HttpContext.Session.GetString("Rol") !=
                "Administrador")
                return StatusCode(403);

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            bool resultado = await _tareaService
                .InsertarTarea(tarea, token);

            return Json(new { success = resultado });
        }


        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ActualizarTarea(
            [FromBody] Tarea tarea)
        {
            string? token =
                HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            bool resultado = await _tareaService
                .ActualizarTarea(tarea, token);

            return Json(new { success = resultado });
        }


        [HttpDelete]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EliminarTarea(
            int id_tarea)
        {
            string? token =
                HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (HttpContext.Session.GetString("Rol") !=
                "Administrador")
                return StatusCode(403);

            bool resultado = await _tareaService
                .EliminarTarea(id_tarea, token);

            return Json(new { success = resultado });
        }
    }
}