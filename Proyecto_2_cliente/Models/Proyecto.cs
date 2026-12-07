namespace Proyecto_2_cliente.Models
{
    public class Proyecto
    {
        public int id_proyecto { get; set; }

        public string nombre_proyecto { get; set; }

        public string descripcion_proyecto { get; set; }

        public DateTime fecha_inicio { get; set; }

        public DateTime? fecha_fin_estimada { get; set; }

        public byte fk_id_estado { get; set; }

        public int fk_id_responsable { get; set; }

        public string? nombre_estado { get; set; }

        public string? nombre_responsable { get; set; }
    }
}
