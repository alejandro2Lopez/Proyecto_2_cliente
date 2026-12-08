using Proyecto_2_cliente.Models;
using System.Net.Http.Headers;
using System.Net.Http.Json;

namespace Proyecto_2_cliente.Services
{
    public class TareaService
    {
        private readonly HttpClient _httpClient;

        public TareaService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }


        public async Task<List<Tarea>> ObtenerTareas(
      int id_proyecto, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Tarea/ObtenerTareas");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response = await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Tarea>>>();

            var tareas = resultado?["tareas"] ?? new List<Tarea>();

            return tareas
                .Where(t => t.id_proyecto == id_proyecto)
                .ToList();
        }


        public async Task<bool> InsertarTarea(
            Tarea tarea, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Post,
                "api/Tarea/InsertarTarea");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            request.Content = JsonContent.Create(tarea);

            using var response =
                await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }


      
        public async Task<bool> ActualizarTarea(
            Tarea tarea, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Put,
                "api/Tarea/ActualizarTarea");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            request.Content = JsonContent.Create(new
            {
                id_tarea = tarea.id_tarea,
                id_estado = tarea.id_estado,
                id_prioridad = tarea.id_prioridad
            });

            using var response =
                await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }


        public async Task<bool> EliminarTarea(
            int id_tarea, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Delete,
                $"api/Tarea/EliminarTarea/{id_tarea}");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response =
                await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }
        public async Task<List<Tarea>> ObtenerTareas(string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Tarea/ObtenerTareas");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response = await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Tarea>>>();

            return resultado?["tareas"] ?? new List<Tarea>();
        }
    }
}