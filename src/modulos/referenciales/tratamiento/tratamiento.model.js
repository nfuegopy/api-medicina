// Este modelo sirve para definir la estructura de un objeto Tratamiento
// y asegurar que los datos tengan un formato consistente.

export class Tratamiento {
  constructor(id, nombre, descripcion, precio_base) {
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.precio_base = precio_base;
  }
}
