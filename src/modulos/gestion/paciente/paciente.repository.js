import pool from "../../../config/database.js";

const PacienteRepository = {
  findAll: async () => {
    const query = `
            SELECT 
                u.id, u.nombre_completo, u.email, u.telefono,
                p.fecha_nacimiento, p.genero, p.direccion,
                c.nombre as ciudad_nombre, p.notas_medicas
            FROM pacientes p
            JOIN usuarios u ON p.usuario_id = u.id
            LEFT JOIN ciudades c ON p.ciudad_id = c.id
            WHERE u.rol = 'paciente'
            ORDER BY u.nombre_completo ASC
        `;
    const [rows] = await pool.query(query);
    return rows;
  },

  findById: async (id) => {
    const query = `
            SELECT 
                u.id, u.nombre_completo, u.email, u.telefono,
                p.fecha_nacimiento, p.genero, p.direccion, p.ciudad_id,
                c.nombre as ciudad_nombre, p.notas_medicas
            FROM pacientes p
            JOIN usuarios u ON p.usuario_id = u.id
            LEFT JOIN ciudades c ON p.ciudad_id = c.id
            WHERE u.id = ? AND u.rol = 'paciente'
        `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  },

  create: async (pacienteData) => {
    const {
      usuario_id,
      fecha_nacimiento,
      genero,
      direccion,
      ciudad_id,
      notas_medicas,
    } = pacienteData;
    const [result] = await pool.query(
      "INSERT INTO pacientes (usuario_id, fecha_nacimiento, genero, direccion, ciudad_id, notas_medicas) VALUES (?, ?, ?, ?, ?, ?)",
      [
        usuario_id,
        fecha_nacimiento,
        genero,
        direccion,
        ciudad_id,
        notas_medicas,
      ]
    );
    return result.affectedRows;
  },

  update: async (id, pacienteData) => {
    const { fecha_nacimiento, genero, direccion, ciudad_id, notas_medicas } =
      pacienteData;
    const [result] = await pool.query(
      "UPDATE pacientes SET fecha_nacimiento = ?, genero = ?, direccion = ?, ciudad_id = ?, notas_medicas = ? WHERE usuario_id = ?",
      [fecha_nacimiento, genero, direccion, ciudad_id, notas_medicas, id]
    );
    return result.affectedRows;
  },
  // Nota: El 'remove' de un paciente se maneja eliminando el 'usuario', y la BD se encarga del resto por la cascada.
};

export default PacienteRepository;
