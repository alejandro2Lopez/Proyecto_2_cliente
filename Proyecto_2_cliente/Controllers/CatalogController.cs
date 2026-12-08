using Microsoft.AspNetCore.Mvc;
using Proyecto_2_cliente.Services;

namespace Proyecto_2_cliente.Controllers
{
    public class CatalogController : Controller
    {
        private readonly CatalogService _catalogService;

        public CatalogController(CatalogService catalogService)
        {
            _catalogService = catalogService;
        }

        [HttpGet]
        public async Task<IActionResult> ObtenerEstadosProyecto()
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (HttpContext.Session.GetString("Rol") != "Administrador")
                return StatusCode(403);

            var estados = await _catalogService
                .ObtenerEstadosProyecto(token);

            return Json(estados);
        }

        [HttpGet]
        public async Task<IActionResult> ObtenerResponsables()
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            var usuarios = await _catalogService
                .ObtenerResponsables(token);

            return Json(usuarios);
        }
        [HttpGet]
        public async Task<IActionResult> ObtenerEstadosTarea()
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            var estados = await _catalogService
                .ObtenerEstadosTarea(token);

            return Json(estados);
        }


        [HttpGet]
        public async Task<IActionResult> ObtenerPrioridades()
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            var prioridades = await _catalogService
                .ObtenerPrioridades(token);

            return Json(prioridades);
        }
        [HttpGet]
        public async Task<IActionResult> ObtenerRoles()
        {
            string? token = HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (HttpContext.Session.GetString("Rol") != "Administrador")
                return StatusCode(403);

            var roles = await _catalogService.ObtenerRoles(token);

            return Json(roles);
        }
    }
}
