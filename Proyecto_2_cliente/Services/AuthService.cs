using Proyecto_2_cliente.DTO;

namespace Proyecto_2_cliente.Services
{
    public class AuthService
    {
        private readonly HttpClient _httpClient;

        public AuthService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<LoginResponseDTO?> Login(
            string email, string contrasennia)
        {
            var usuario = new
            {
                Email = email,
                Contrasennia = contrasennia
            };

            var response = await _httpClient.PostAsJsonAsync(
                "api/Auth/AuthUser", usuario);

            if (!response.IsSuccessStatusCode)
                return null;

            return await response.Content
                .ReadFromJsonAsync<LoginResponseDTO>();
        }
    }
}
