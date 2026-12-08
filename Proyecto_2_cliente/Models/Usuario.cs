namespace Proyecto_2_cliente.Models
{
    public class Usuario
    {
        public int id_usuario { get; set; }

        public string? nombre_usuario { get; set; }

        public string? email_usuario { get; set; }

        public string? contrasennia { get; set; }

        public bool activo { get; set; }

        public Rol rol { get; set; }
    }
}
