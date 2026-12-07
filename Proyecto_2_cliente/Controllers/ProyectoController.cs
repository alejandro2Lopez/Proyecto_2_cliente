using Microsoft.AspNetCore.Mvc;
using Proyecto_2_cliente.Models;
using Proyecto_2_cliente.Services;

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
    }
}
