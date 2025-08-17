import pool from "../../../config/database.js";

const HorarioDoctorRepository = {
  findAll: async () => {
    const query = `
            SELECT h.*, u.nombre_completo AS doctor_nombre 
            FROM horarios_doctores h
            JOIN usuarios u ON h.doctor_id = u.id
            ORDER BY h.doctor_id, h.dia_semana, h.hora_inicio
        `;
    const [rows] = await pool.query(query);
    return rows;
  },

  findById: async (id) => {
    const query = `
            SELECT h.*, u.nombre_completo AS doctor_nombre 
            FROM horarios_doctores h
            JOIN usuarios u ON h.doctor_id = u.id
            WHERE h.id = ?
        `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  },

  findByDoctorId: async (doctor_id) => {
    const query = `
            SELECT h.*, u.nombre_completo AS doctor_nombre 
            FROM horarios_doctores h
            JOIN usuarios u ON h.doctor_id = u.id
            WHERE h.doctor_id = ?
            ORDER BY h.dia_semana, h.hora_inicio
        `;
    const [rows] = await pool.query(query, [doctor_id]);
    return rows;
  },

  create: async (horario) => {
    const { doctor_id, dia_semana, hora_inicio, hora_fin } = horario;
    const [result] = await pool.query(
      "INSERT INTO horarios_doctores (doctor_id, dia_semana, hora_inicio, hora_fin) VALUES (?, ?, ?, ?)",
      [doctor_id, dia_semana, hora_inicio, hora_fin]
    );
    return result.insertId;
  },

  update: async (id, horario) => {
    const { doctor_id, dia_semana, hora_inicio, hora_fin } = horario;
    const [result] = await pool.query(
      "UPDATE horarios_doctores SET doctor_id = ?, dia_semana = ?, hora_inicio = ?, hora_fin = ? WHERE id = ?",
      [doctor_id, dia_semana, hora_inicio, hora_fin, id]
    );
    return result.affectedRows;
  },

  remove: async (id) => {
    const [result] = await pool.query(
      "DELETE FROM horarios_doctores WHERE id = ?",
      [id]
    );
    return result.affectedRows;
  },
};

export default HorarioDoctorRepository;
