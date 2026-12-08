using Proyecto_2_cliente.Models;
using System.Net.Http.Headers;
using System.Net.Http.Json;

namespace Proyecto_2_cliente.Services
{
    public class UsuarioService
    {
        private readonly HttpClient _httpClient;

        public UsuarioService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }


  

        public async Task<List<Usuario>> ObtenerUsuarios(
            string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Get,
                "api/Usuario/ObtenerUsuarios");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response =
                await _httpClient.SendAsync(request);

            response.EnsureSuccessStatusCode();

            var resultado = await response.Content
                .ReadFromJsonAsync<Dictionary<string, List<Usuario>>>();

            var usuarios = resultado?["usuarios"]
                ?? new List<Usuario>();

        
            foreach (var usuario in usuarios)
            {
                usuario.contrasennia = null;
            }

            return usuarios;
        }


    

        public async Task<bool> InsertarUsuario(
            Usuario usuario, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Post,
                "api/Usuario/InsertarUsuario");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            request.Content = JsonContent.Create(usuario);

            using var response =
                await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }


     

        public async Task<bool> ActualizarUsuario(
            Usuario usuario, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Put,
                "api/Usuario/ActualizarUsuario");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            request.Content = JsonContent.Create(usuario);

            using var response =
                await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }


      

        public async Task<bool> EliminarUsuario(
            int id_usuario, string token)
        {
            using var request = new HttpRequestMessage(
                HttpMethod.Delete,
                $"api/Usuario/EliminarUsuario/{id_usuario}");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            using var response =
                await _httpClient.SendAsync(request);

            return response.IsSuccessStatusCode;
        }
    }
}