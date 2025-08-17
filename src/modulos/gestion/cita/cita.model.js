export class Cita {
  constructor(
    id,
    paciente_id,
    paciente_nombre,
    doctor_id,
    doctor_nombre,
    fecha_cita,
    hora_inicio,
    hora_fin,
    motivo,
    estado
  ) {
    this.id = id;
    this.paciente_id = paciente_id;
    this.paciente_nombre = paciente_nombre;
    this.doctor_id = doctor_id;
    this.doctor_nombre = doctor_nombre;
    this.fecha_cita = fecha_cita;
    this.hora_inicio = hora_inicio;
    this.hora_fin = hora_fin;
    this.motivo = motivo;
    this.estado = estado;
  }
}
