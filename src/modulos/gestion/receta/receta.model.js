// Modelo para el encabezado de la receta
export class Receta {
  constructor(
    id,
    paciente_nombre,
    doctor_nombre,
    fecha_receta,
    indicaciones,
    medicamentos = []
  ) {
    this.id = id;
    this.paciente_nombre = paciente_nombre;
    this.doctor_nombre = doctor_nombre;
    this.fecha_receta = fecha_receta;
    this.indicaciones = indicaciones;
    this.medicamentos = medicamentos; // Array que contendrá los detalles
  }
}

// Modelo para el detalle de cada medicamento en la receta
export class RecetaMedicamento {
  constructor(id, nombre_medicamento, dosis, frecuencia, duracion, notas) {
    this.id = id;
    this.nombre_medicamento = nombre_medicamento;
    this.dosis = dosis;
    this.frecuencia = frecuencia;
    this.duracion = duracion;
    this.notas = notas;
  }
}
