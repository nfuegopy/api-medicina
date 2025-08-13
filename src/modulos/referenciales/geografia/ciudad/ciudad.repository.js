import pool from "../../../../config/database.js";

const CiudadRepository = {
  findAll: async () => {
    const query = `
            SELECT 
                c.id, 
                c.nombre, 
                d.nombre AS departamento_nombre, 
                p.nombre AS pais_nombre
            FROM ciudades c
            JOIN departamentos d ON c.departamento_id = d.id
            JOIN paises p ON d.pais_id = p.id
            ORDER BY c.nombre ASC
        `;
    const [rows] = await pool.query(query);
    return rows;
  },

  findById: async (id) => {
    const query = `
            SELECT 
                c.id, 
                c.nombre, 
                c.departamento_id,
                d.nombre AS departamento_nombre,
                p.id as pais_id,
                p.nombre AS pais_nombre 
            FROM ciudades c
            JOIN departamentos d ON c.departamento_id = d.id
            JOIN paises p ON d.pais_id = p.id
            WHERE c.id = ?
        `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  },

  create: async (nombre, departamento_id) => {
    const [result] = await pool.query(
      "INSERT INTO ciudades (nombre, departamento_id) VALUES (?, ?)",
      [nombre, departamento_id]
    );
    return result.insertId;
  },

  update: async (id, nombre, departamento_id) => {
    const [result] = await pool.query(
      "UPDATE ciudades SET nombre = ?, departamento_id = ? WHERE id = ?",
      [nombre, departamento_id, id]
    );
    return result.affectedRows;
  },

  remove: async (id) => {
    const [result] = await pool.query("DELETE FROM ciudades WHERE id = ?", [
      id,
    ]);
    return result.affectedRows;
  },

  createMany: async (ciudades) => {
    const valores = ciudades.map((ciudad) => [
      ciudad.nombre,
      ciudad.departamento_id,
    ]);
    const [result] = await pool.query(
      "INSERT INTO ciudades (nombre, departamento_id) VALUES ?",
      [valores]
    );
    return result.affectedRows;
  },
};

export default CiudadRepository;
