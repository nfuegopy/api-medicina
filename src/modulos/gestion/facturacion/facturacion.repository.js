import pool from "../../../config/database.js";

const FacturacionRepository = {
  // === FACTURAS (ENCABEZADO) ===
  createFactura: async (facturaData) => {
    const { paciente_id, fecha_emision, fecha_vencimiento } = facturaData;
    const [result] = await pool.query(
      'INSERT INTO facturas (paciente_id, fecha_emision, fecha_vencimiento, estado) VALUES (?, ?, ?, "Borrador")',
      [paciente_id, fecha_emision, fecha_vencimiento]
    );
    return result.insertId;
  },

  findFacturaById: async (id) => {
    const query = `
            SELECT f.*, u.nombre_completo AS paciente_nombre
            FROM facturas f
            JOIN usuarios u ON f.paciente_id = u.id
            WHERE f.id = ?
        `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  },

  updateFacturaTotal: async (factura_id) => {
    const query = `
            UPDATE facturas f
            SET monto_total = (SELECT SUM(precio_total) FROM factura_items WHERE factura_id = ?)
            WHERE f.id = ?
        `;
    await pool.query(query, [factura_id, factura_id]);
  },

  // === FACTURA_ITEMS (DETALLE) ===
  addItemToFactura: async (itemData) => {
    const {
      factura_id,
      tratamiento_id,
      descripcion,
      cantidad,
      precio_unitario,
    } = itemData;
    const precio_total = cantidad * precio_unitario;
    const [result] = await pool.query(
      "INSERT INTO factura_items (factura_id, tratamiento_id, descripcion, cantidad, precio_unitario, precio_total) VALUES (?, ?, ?, ?, ?, ?)",
      [
        factura_id,
        tratamiento_id,
        descripcion,
        cantidad,
        precio_unitario,
        precio_total,
      ]
    );
    return result.insertId;
  },

  findItemsByFacturaId: async (factura_id) => {
    const query = `
            SELECT fi.id, fi.descripcion, fi.cantidad, fi.precio_unitario, fi.precio_total
            FROM factura_items fi
            WHERE fi.factura_id = ?
        `;
    const [rows] = await pool.query(query, [factura_id]);
    return rows;
  },
};

export default FacturacionRepository;
