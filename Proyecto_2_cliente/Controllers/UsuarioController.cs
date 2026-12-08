using Microsoft.AspNetCore.Mvc;
using Proyecto_2_cliente.Models;
using Proyecto_2_cliente.Services;

namespace Proyecto_2_cliente.Controllers
{
    public class UsuarioController : Controller
    {
        private readonly UsuarioService _usuarioService;

        public UsuarioController(UsuarioService usuarioService)
        {
            _usuarioService = usuarioService;
        }


        public IActionResult Index()
        {
            if (string.IsNullOrEmpty(
                HttpContext.Session.GetString("Token")))
            {
                return RedirectToAction("Login", "Auth");
            }

            if (!EsAdministrador())
                return StatusCode(403);

            return View();
        }



        [HttpGet]
        public async Task<IActionResult> ObtenerUsuarios()
        {
            string? token =
                HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (!EsAdministrador())
                return StatusCode(403);

            var usuarios = await _usuarioService
                .ObtenerUsuarios(token);

            return Json(usuarios);
        }



        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> InsertarUsuario(
            [FromBody] Usuario usuario)
        {
            string? token =
                HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (!EsAdministrador())
                return StatusCode(403);

            if (!ModelState.IsValid ||
                string.IsNullOrWhiteSpace(usuario.nombre_usuario) ||
                string.IsNullOrWhiteSpace(usuario.email_usuario) ||
                string.IsNullOrWhiteSpace(usuario.contrasennia) ||
                usuario.rol == null ||
                usuario.rol.Id_rol <= 0)
            {
                return BadRequest();
            }

            bool resultado = await _usuarioService
                .InsertarUsuario(usuario, token);

            return Json(new { success = resultado });
        }



        [HttpPut]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ActualizarUsuario(
            [FromBody] Usuario usuario)
        {
            string? token =
                HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (!EsAdministrador())
                return StatusCode(403);

            if (!ModelState.IsValid ||
                usuario.id_usuario <= 0 ||
                string.IsNullOrWhiteSpace(usuario.nombre_usuario) ||
                string.IsNullOrWhiteSpace(usuario.email_usuario) ||
                usuario.rol == null ||
                usuario.rol.Id_rol <= 0)
            {
                return BadRequest();
            }

            if (string.IsNullOrWhiteSpace(usuario.contrasennia))
                usuario.contrasennia = null;

            bool resultado = await _usuarioService
                .ActualizarUsuario(usuario, token);

            return Json(new { success = resultado });
        }


   

        [HttpDelete]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EliminarUsuario(
            int id_usuario)
        {
            string? token =
                HttpContext.Session.GetString("Token");

            if (string.IsNullOrEmpty(token))
                return Unauthorized();

            if (!EsAdministrador())
                return StatusCode(403);

            if (id_usuario <= 0)
                return BadRequest();

            bool resultado = await _usuarioService
                .EliminarUsuario(id_usuario, token);

            return Json(new { success = resultado });
        }


 

        private bool EsAdministrador()
        {
            return HttpContext.Session.GetString("Rol")
                == "Administrador";
        }
    }
}