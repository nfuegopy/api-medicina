import pool from "../../../config/database.js";

const TratamientoRepository = {
  findAll: async () => {
    const [rows] = await pool.query(
      "SELECT * FROM tratamientos ORDER BY nombre ASC"
    );
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.query("SELECT * FROM tratamientos WHERE id = ?", [
      id,
    ]);
    return rows[0];
  },

  create: async (nombre, descripcion, precio_base) => {
    const [result] = await pool.query(
      "INSERT INTO tratamientos (nombre, descripcion, precio_base) VALUES (?, ?, ?)",
      [nombre, descripcion, precio_base]
    );
    return result.insertId;
  },

  update: async (id, nombre, descripcion, precio_base) => {
    const [result] = await pool.query(
      "UPDATE tratamientos SET nombre = ?, descripcion = ?, precio_base = ? WHERE id = ?",
      [nombre, descripcion, precio_base, id]
    );
    return result.affectedRows;
  },

  remove: async (id) => {
    const [result] = await pool.query("DELETE FROM tratamientos WHERE id = ?", [
      id,
    ]);
    return result.affectedRows;
  },

  createMany: async (tratamientos) => {
    const valores = tratamientos.map((t) => [
      t.nombre,
      t.descripcion,
      t.precio_base,
    ]);
    const [result] = await pool.query(
      "INSERT INTO tratamientos (nombre, descripcion, precio_base) VALUES ?",
      [valores]
    );
    return result.affectedRows;
  },
};

export default TratamientoRepository;
