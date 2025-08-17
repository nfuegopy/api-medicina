import pool from "../../../config/database.js";

const HistoriaMedicaRepository = {
  findAll: async () => {
    const query = `
            SELECT 
                h.id, h.cita_id, h.fecha_historia, h.titulo, h.notas,
                paciente.nombre_completo AS paciente_nombre,
                doctor.nombre_completo AS doctor_nombre
            FROM historias_medicas h
            JOIN usuarios paciente ON h.paciente_id = paciente.id
            JOIN usuarios doctor ON h.doctor_id = doctor.id
            ORDER BY h.fecha_historia DESC
        `;
    const [rows] = await pool.query(query);
    return rows;
  },

  findByPacienteId: async (paciente_id) => {
    const query = `
            SELECT 
                h.id, h.cita_id, h.fecha_historia, h.titulo, h.notas,
                doctor.nombre_completo AS doctor_nombre
            FROM historias_medicas h
            JOIN usuarios doctor ON h.doctor_id = doctor.id
            WHERE h.paciente_id = ?
            ORDER BY h.fecha_historia DESC
        `;
    const [rows] = await pool.query(query, [paciente_id]);
    return rows;
  },

  findById: async (id) => {
    const query = `
            SELECT 
                h.id, h.paciente_id, h.doctor_id, h.cita_id, h.fecha_historia, h.titulo, h.notas,
                paciente.nombre_completo AS paciente_nombre,
                doctor.nombre_completo AS doctor_nombre
            FROM historias_medicas h
            JOIN usuarios paciente ON h.paciente_id = paciente.id
            JOIN usuarios doctor ON h.doctor_id = doctor.id
            WHERE h.id = ?
        `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  },

  create: async (historiaData) => {
    const { paciente_id, doctor_id, cita_id, fecha_historia, titulo, notas } =
      historiaData;
    const [result] = await pool.query(
      "INSERT INTO historias_medicas (paciente_id, doctor_id, cita_id, fecha_historia, titulo, notas) VALUES (?, ?, ?, ?, ?, ?)",
      [paciente_id, doctor_id, cita_id, fecha_historia, titulo, notas]
    );
    return result.insertId;
  },

  update: async (id, historiaData) => {
    const { fecha_historia, titulo, notas } = historiaData;
    const [result] = await pool.query(
      "UPDATE historias_medicas SET fecha_historia = ?, titulo = ?, notas = ? WHERE id = ?",
      [fecha_historia, titulo, notas, id]
    );
    return result.affectedRows;
  },

  remove: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM historias_medicas WHERE id = ?",
      [id]
    );
    return result.affectedRows;
  },
};

export default HistoriaMedicaRepository;
