using Microsoft.AspNetCore.Mvc;
using Proyecto_2_cliente.Models;
using Proyecto_2_cliente.Services;
using System.Net.Http.Headers;

namespace Proyecto_2_cliente.Controllers
{
    public class ProyectoController : Controller
    {
        private readonly ProyectoService _proyectoService;

        public ProyectoController(ProyectoService proyectoService)
        {
            _proyectoService = proyectoService;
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

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> InsertarProyecto(
            [FromBody] Proyecto proyecto)
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            bool resultado = await _proyectoService
                .InsertarProyecto(proyecto, token);

            return Json(new { success = resultado });
        }
        [HttpGet]
        public async Task<IActionResult> ObtenerProyectos()
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            var proyectos = await _proyectoService
                .ObtenerProyectos(token);

            return Json(proyectos);
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ActualizarProyecto(
     [FromBody] Proyecto proyecto)
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (HttpContext.Session.GetString("Rol") != "Administrador")
                return StatusCode(403);

            bool resultado = await _proyectoService
                .ActualizarProyecto(proyecto, token);

            return Json(new { success = resultado });
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EliminarProyecto(
    int id_proyecto)
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (HttpContext.Session.GetString("Rol") != "Administrador")
                return StatusCode(403);

            bool resultado = await _proyectoService
                .EliminarProyecto(id_proyecto, token);

            return Json(new { success = resultado });
        }
    }
    }
