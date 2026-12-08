namespace Proyecto_2_cliente.Models
{
    public class Tarea
    {
        public int id_tarea { get; set; }

        public int id_proyecto { get; set; }

        public string? titulo_tarea { get; set; }

        public string? descripcion_tarea { get; set; }

        public int id_asignado { get; set; }

        public string? nombre_usuario { get; set; }

        public byte id_estado { get; set; }

        public string? nombre_estado { get; set; }

        public byte id_prioridad { get; set; }

        public string? nombre_prioridad { get; set; }

        public DateTime? fecha_vencimiento { get; set; }

        public DateTime fecha_creacion { get; set; }
    }
}