import pool from "../../../config/database.js";

const MedicamentoRepository = {
  findAll: async () => {
    const [rows] = await pool.query(
      "SELECT * FROM medicamentos ORDER BY nombre_comercial ASC"
    );
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.query("SELECT * FROM medicamentos WHERE id = ?", [
      id,
    ]);
    return rows[0];
  },

  create: async (nombre_comercial, nombre_generico, notas) => {
    const [result] = await pool.query(
      "INSERT INTO medicamentos (nombre_comercial, nombre_generico, notas) VALUES (?, ?, ?)",
      [nombre_comercial, nombre_generico, notas]
    );
    return result.insertId;
  },

  update: async (id, nombre_comercial, nombre_generico, notas) => {
    const [result] = await pool.query(
      "UPDATE medicamentos SET nombre_comercial = ?, nombre_generico = ?, notas = ? WHERE id = ?",
      [nombre_comercial, nombre_generico, notas, id]
    );
    return result.affectedRows;
  },

  remove: async (id) => {
    const [result] = await pool.query("DELETE FROM medicamentos WHERE id = ?", [
      id,
    ]);
    return result.affectedRows;
  },

  createMany: async (medicamentos) => {
    const valores = medicamentos.map((m) => [
      m.nombre_comercial,
      m.nombre_generico,
      m.notas,
    ]);
    const [result] = await pool.query(
      "INSERT INTO medicamentos (nombre_comercial, nombre_generico, notas) VALUES ?",
      [valores]
    );
    return result.affectedRows;
  },
};

export default MedicamentoRepository;
