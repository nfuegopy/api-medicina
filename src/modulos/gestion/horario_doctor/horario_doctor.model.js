export class HorarioDoctor {
  constructor(id, doctor_id, dia_semana, hora_inicio, hora_fin, doctor_nombre) {
    this.id = id;
    this.doctor_id = doctor_id;
    this.dia_semana = dia_semana;
    this.hora_inicio = hora_inicio;
    this.hora_fin = hora_fin;
    // Campo adicional para mostrar el nombre del doctor
    this.doctor_nombre = doctor_nombre;
  }
}
