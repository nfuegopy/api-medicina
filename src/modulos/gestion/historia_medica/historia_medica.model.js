export class HistoriaMedica {
  constructor(
    id,
    paciente_nombre,
    doctor_nombre,
    cita_id,
    fecha_historia,
    titulo,
    notas
  ) {
    this.id = id;
    this.paciente_nombre = paciente_nombre;
    this.doctor_nombre = doctor_nombre;
    this.cita_id = cita_id;
    this.fecha_historia = fecha_historia;
    this.titulo = titulo;
    this.notas = notas;
  }
}
