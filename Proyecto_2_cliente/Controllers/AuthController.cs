using Microsoft.AspNetCore.Mvc;
using Proyecto_2_cliente.Models;
using Proyecto_2_cliente.Services;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

public class AuthController : Controller
{
    private readonly AuthService _authService;

    public AuthController(AuthService authService)
    {
        _authService = authService;
    }

    [HttpGet]
    public IActionResult Login()
    {
        return View();
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Login(LoginViewModel model)
    {
        if (!ModelState.IsValid)
            return View(model);

        var resultado = await _authService.Login(
            model.Email, model.Password);

        if (resultado == null)
        {
            ViewBag.Error = "No se pudo iniciar sesión";
            return View(model);
        }

        HttpContext.Session.SetString(
            "Token", resultado.access_token);
        HttpContext.Session.SetString(
    "Token", resultado.access_token);

        var handler = new JwtSecurityTokenHandler();

        var jwt = handler.ReadJwtToken(resultado.access_token);

        string rol = jwt.Claims.FirstOrDefault(c =>
            c.Type == "role" ||
            c.Type == ClaimTypes.Role)?.Value ?? "";

        string nombre = jwt.Claims.FirstOrDefault(c =>
            c.Type == "name" ||
            c.Type == ClaimTypes.Name)?.Value ?? "";
        string idUsuario = jwt.Claims.FirstOrDefault(c =>
    c.Type == ClaimTypes.NameIdentifier ||
    c.Type == "nameid" ||
    c.Type == "sub"
)?.Value ?? "";

        HttpContext.Session.SetString("IdUsuario", idUsuario);
        HttpContext.Session.SetString("Rol", rol);
        HttpContext.Session.SetString("Nombre", nombre);

     
        return RedirectToAction("Index", "Home");
    }
    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Logout()
    {
        HttpContext.Session.Clear();

        return RedirectToAction("Login", "Auth");
    }
}