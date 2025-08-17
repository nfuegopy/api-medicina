import pool from "../../../config/database.js";

const CitaRepository = {
  findAll: async () => {
    const query = `
            SELECT 
                c.id, c.paciente_id, c.doctor_id, c.fecha_cita, c.hora_inicio, c.hora_fin, c.motivo, c.estado,
                paciente.nombre_completo AS paciente_nombre,
                doctor.nombre_completo AS doctor_nombre
            FROM citas c
            JOIN usuarios paciente ON c.paciente_id = paciente.id
            JOIN usuarios doctor ON c.doctor_id = doctor.id
            ORDER BY c.fecha_cita, c.hora_inicio
        `;
    const [rows] = await pool.query(query);
    return rows;
  },

  findById: async (id) => {
    const query = `
            SELECT 
                c.id, c.paciente_id, c.doctor_id, c.fecha_cita, c.hora_inicio, c.hora_fin, c.motivo, c.estado,
                paciente.nombre_completo AS paciente_nombre,
                doctor.nombre_completo AS doctor_nombre
            FROM citas c
            JOIN usuarios paciente ON c.paciente_id = paciente.id
            JOIN usuarios doctor ON c.doctor_id = doctor.id
            WHERE c.id = ?
        `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  },

  create: async (citaData) => {
    const {
      paciente_id,
      doctor_id,
      fecha_cita,
      hora_inicio,
      hora_fin,
      motivo,
    } = citaData;
    const [result] = await pool.query(
      'INSERT INTO citas (paciente_id, doctor_id, fecha_cita, hora_inicio, hora_fin, motivo, estado) VALUES (?, ?, ?, ?, ?, ?, "Programada")',
      [paciente_id, doctor_id, fecha_cita, hora_inicio, hora_fin, motivo]
    );
    return result.insertId;
  },

  findConflict: async (doctor_id, fecha_cita, hora_inicio, hora_fin) => {
    const query = `
            SELECT id FROM citas
            WHERE doctor_id = ? 
              AND fecha_cita = ?
              AND (hora_inicio < ? AND hora_fin > ?)
              AND estado NOT IN ('Cancelada', 'Completada')
        `;
    const [rows] = await pool.query(query, [
      doctor_id,
      fecha_cita,
      hora_fin,
      hora_inicio,
    ]);
    return rows[0];
  },

  updateStatus: async (id, estado) => {
    const [result] = await pool.query(
      "UPDATE citas SET estado = ? WHERE id = ?",
      [estado, id]
    );
    return result.affectedRows;
  },
};

export default CitaRepository;
