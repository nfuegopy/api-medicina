import pool from "../../../config/database.js";

const RecetaRepository = {
  // === RECETAS (ENCABEZADO) ===
  createReceta: async (recetaData) => {
    const { paciente_id, doctor_id, fecha_receta, indicaciones } = recetaData;
    const [result] = await pool.query(
      "INSERT INTO recetas (paciente_id, doctor_id, fecha_receta, indicaciones) VALUES (?, ?, ?, ?)",
      [paciente_id, doctor_id, fecha_receta, indicaciones]
    );
    return result.insertId;
  },

  findRecetaById: async (id) => {
    const query = `
            SELECT r.*, p.nombre_completo AS paciente_nombre, d.nombre_completo AS doctor_nombre
            FROM recetas r
            JOIN usuarios p ON r.paciente_id = p.id
            JOIN usuarios d ON r.doctor_id = d.id
            WHERE r.id = ?
        `;
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  },

  // === RECETA_MEDICAMENTOS (DETALLE) ===
  addMedicamentoToReceta: async (detalleData) => {
    const { receta_id, medicamento_id, dosis, frecuencia, duracion, notas } =
      detalleData;
    const [result] = await pool.query(
      "INSERT INTO receta_medicamentos (receta_id, medicamento_id, dosis, frecuencia, duracion, notas) VALUES (?, ?, ?, ?, ?, ?)",
      [receta_id, medicamento_id, dosis, frecuencia, duracion, notas]
    );
    return result.insertId;
  },

  findMedicamentosByRecetaId: async (receta_id) => {
    const query = `
            SELECT rm.id, m.nombre_comercial AS nombre_medicamento, rm.dosis, rm.frecuencia, rm.duracion, rm.notas
            FROM receta_medicamentos rm
            JOIN medicamentos m ON rm.medicamento_id = m.id
            WHERE rm.receta_id = ?
        `;
    const [rows] = await pool.query(query, [receta_id]);
    return rows;
  },
};

export default RecetaRepository;
