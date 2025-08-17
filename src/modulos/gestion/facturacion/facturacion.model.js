// Modelo para el encabezado de la factura
export class Factura {
  constructor(
    id,
    paciente_nombre,
    fecha_emision,
    fecha_vencimiento,
    monto_total,
    monto_pagado,
    estado,
    items = []
  ) {
    this.id = id;
    this.paciente_nombre = paciente_nombre;
    this.fecha_emision = fecha_emision;
    this.fecha_vencimiento = fecha_vencimiento;
    this.monto_total = monto_total;
    this.monto_pagado = monto_pagado;
    this.estado = estado;
    this.items = items; // Array que contendrá los detalles
  }
}

// Modelo para cada línea de la factura
export class FacturaItem {
  constructor(id, descripcion, cantidad, precio_unitario, precio_total) {
    this.id = id;
    this.descripcion = descripcion;
    this.cantidad = cantidad;
    this.precio_unitario = precio_unitario;
    this.precio_total = precio_total;
  }
}
