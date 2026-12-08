using Proyecto_2_cliente.Models;
using System.Net.Http.Headers;

namespace Proyecto_2_cliente.Services
{
    public class CatalogService
    {
        private readonly HttpClient _httpClient;

        public CatalogService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<List<Estado>> ObtenerEstadosProyecto(string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Catalogo/ObtenerEstadosProyecto");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response = await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Estado>>>();

            return resultado?["estado"] ?? new List<Estado>();
        }
        public async Task<List<Usuario>> ObtenerResponsables(string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Usuario/ObtenerUsuarios");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response = await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Usuario>>>();

            return resultado != null &&
                   resultado.TryGetValue("usuarios", out var usuarios)
                ? usuarios
                : new List<Usuario>();
        }
        public async Task<List<Estado>> ObtenerEstadosTarea(
    string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Catalogo/ObtenerEstadosTarea");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response =
                await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Estado>>>();

            return resultado?["estado"] ?? new List<Estado>();
        }


        public async Task<List<Prioridad>> ObtenerPrioridades(
            string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Catalogo/ObtenerPrioridades");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response =
                await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Prioridad>>>();

            return resultado?["prioridades"] ?? new List<Prioridad>();
        }
        public async Task<List<Rol>> ObtenerRoles(string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Catalogo/ObtenerRoles");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response =
                await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Rol>>>();

            return resultado?["roles"] ?? new List<Rol>();
        }
    }


}
