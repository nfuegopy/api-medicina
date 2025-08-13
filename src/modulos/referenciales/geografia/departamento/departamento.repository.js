import pool from "../../../../config/database.js";

const DepartamentoRepository = {
  // READ: Leer todos los departamentos con el nombre de su país
  findAll: async () => {
    const query = `
            SELECT d.id, d.nombre, p.nombre AS pais_nombre 
            FROM departamentos d
            JOIN paises p ON d.pais_id = p.id
            ORDER BY d.nombre ASC
        `;
    const [rows] = await pool.query(query);
    return rows;
  },

  // READ: Leer un departamento por su ID
  findById: async (id) => {
    const query = `
            SELECT d.id, d.nombre, d.pais_id, p.nombre AS pais_nombre 
            FROM departamentos d
            JOIN paises p ON d.pais_id = p.id
            WHERE d.id = ?
        `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  },

  // CREATE: Crear un nuevo departamento
  create: async (nombre, pais_id) => {
    const [result] = await pool.query(
      "INSERT INTO departamentos (nombre, pais_id) VALUES (?, ?)",
      [nombre, pais_id]
    );
    return result.insertId;
  },

  // UPDATE: Actualizar un departamento
  update: async (id, nombre, pais_id) => {
    const [result] = await pool.query(
      "UPDATE departamentos SET nombre = ?, pais_id = ? WHERE id = ?",
      [nombre, pais_id, id]
    );
    return result.affectedRows;
  },

  // DELETE: Eliminar un departamento
  remove: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM departamentos WHERE id = ?",
      [id]
    );
    return result.affectedRows;
  },

  // CREATE MANY: Crear múltiples departamentos a la vez
  createMany: async (departamentos) => {
    const valores = departamentos.map((depto) => [depto.nombre, depto.pais_id]);
    const [result] = await pool.query(
      "INSERT INTO departamentos (nombre, pais_id) VALUES ?",
      [valores]
    );
    return result.affectedRows;
  },
};

export default DepartamentoRepository;
