using Microsoft.AspNetCore.Mvc;
using Proyecto_2_cliente.Models;
using System.Net.Http.Headers;

namespace Proyecto_2_cliente.Services
{
    public class ProyectoService
    {
        private readonly HttpClient _httpClient;

        public ProyectoService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<bool> InsertarProyecto(
            Proyecto proyecto, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Post,
                "api/Proyecto/InsertarProyecto");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            request.Content = JsonContent.Create(proyecto);

            using var response = await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }
        public async Task<List<Proyecto>> ObtenerProyectos(string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Proyecto/ObtenerProyectos");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response = await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Proyecto>>>();

            return resultado?["proyectos"] ?? new List<Proyecto>();
        }
        public async Task<bool> ActualizarProyecto(
   Proyecto proyecto, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Post,
                "api/Proyecto/ActualizarProyecto");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            request.Content = JsonContent.Create(proyecto);

            using var response = await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }
    
    public async Task<bool> EliminarProyecto(
    int id_proyecto, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                $"api/Proyecto/EliminarProyecto/{id_proyecto}");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response = await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }
    }
}
