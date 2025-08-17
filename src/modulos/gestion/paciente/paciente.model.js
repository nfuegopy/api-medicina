export class Paciente {
  constructor(
    id,
    nombre_completo,
    email,
    telefono,
    fecha_nacimiento,
    genero,
    direccion,
    ciudad_nombre,
    notas_medicas
  ) {
    this.id = id;
    this.nombre_completo = nombre_completo;
    this.email = email;
    this.telefono = telefono;
    this.fecha_nacimiento = fecha_nacimiento;
    this.genero = genero;
    this.direccion = direccion;
    this.ciudad_nombre = ciudad_nombre;
    this.notas_medicas = notas_medicas;
  }
}
