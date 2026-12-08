using System.Text.Json.Serialization;

namespace Proyecto_2_cliente.Models
{
    public class Rol
    {
        [JsonPropertyName("id_rol")]
        public int Id_rol { get; set; }

        public string nombre_rol { get; set; } = "";

        public string descripcion_rol { get; set; } = "";
    }
}