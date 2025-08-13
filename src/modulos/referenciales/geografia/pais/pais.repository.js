import pool from "../../../../config/database.js";

const PaisRepository = {
  // READ: Leer todos los países
  findAll: async () => {
    const [rows] = await pool.query(
      "SELECT id, nombre FROM paises ORDER BY nombre ASC"
    );
    return rows;
  },

  // READ: Leer un país por su ID
  findById: async (id) => {
    const [rows] = await pool.query(
      "SELECT id, nombre FROM paises WHERE id = ?",
      [id]
    );
    return rows[0]; // Devuelve el primer resultado o undefined si no se encuentra
  },

  // CREATE: Crear un nuevo país
  create: async (nombre) => {
    const [result] = await pool.query(
      "INSERT INTO paises (nombre) VALUES (?)",
      [nombre]
    );
    // Devolvemos el ID del nuevo registro insertado
    return result.insertId;
  },

  // UPDATE: Actualizar un país existente
  update: async (id, nombre) => {
    const [result] = await pool.query(
      "UPDATE paises SET nombre = ? WHERE id = ?",
      [nombre, id]
    );
    // Devuelve el número de filas afectadas (debería ser 1 si tuvo éxito)
    return result.affectedRows;
  },

  // DELETE: Eliminar un país
  remove: async (id) => {
    const [result] = await pool.query("DELETE FROM paises WHERE id = ?", [id]);
    // Devuelve el número de filas afectadas
    return result.affectedRows;
  },

  createMany: async (paises) => {
    // El array de 'paises' viene como [{nombre: 'País1'}, {nombre: 'País2'}]
    // Debemos transformarlo a un array de arrays: [['País1'], ['País2']]
    const valores = paises.map((pais) => [pais.nombre]);

    // La consulta SQL para inserción masiva
    const [result] = await pool.query("INSERT INTO paises (nombre) VALUES ?", [
      valores,
    ]);

    // Devuelve el número de filas nuevas insertadas
    return result.affectedRows;
  },
};

export default PaisRepository;
