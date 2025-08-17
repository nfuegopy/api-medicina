import RecetaRepository from "./receta.repository.js";
import UsuarioRepository from "../../seguridad/usuario/usuario.repository.js";
import { Receta, RecetaMedicamento } from "./receta.model.js";

const RecetaService = {
  createReceta: async (recetaData) => {
    const paciente = await UsuarioRepository.findById(recetaData.paciente_id);
    const doctor = await UsuarioRepository.findById(recetaData.doctor_id);
    if (!paciente || paciente.rol !== "paciente")
      throw new Error("ID de paciente inválido.");
    if (!doctor || doctor.rol !== "doctor")
      throw new Error("ID de doctor inválido.");

    const newId = await RecetaRepository.createReceta(recetaData);
    return await RecetaRepository.findRecetaById(newId);
  },

  addMedicamentoToReceta: async (detalleData) => {
    // Aquí se podrían añadir validaciones, como verificar que el medicamento_id existe
    await RecetaRepository.addMedicamentoToReceta(detalleData);
    return { message: "Medicamento añadido a la receta exitosamente." };
  },

  getRecetaCompletaById: async (receta_id) => {
    const recetaDb = await RecetaRepository.findRecetaById(receta_id);
    if (!recetaDb) return null;

    const medicamentosDb = await RecetaRepository.findMedicamentosByRecetaId(
      receta_id
    );
    const medicamentos = medicamentosDb.map(
      (m) =>
        new RecetaMedicamento(
          m.id,
          m.nombre_medicamento,
          m.dosis,
          m.frecuencia,
          m.duracion,
          m.notas
        )
    );

    return new Receta(
      recetaDb.id,
      recetaDb.paciente_nombre,
      recetaDb.doctor_nombre,
      recetaDb.fecha_receta,
      recetaDb.indicaciones,
      medicamentos
    );
  },
};

export default RecetaService;
