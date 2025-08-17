import HistoriaMedicaRepository from "./historia_medica.repository.js";
import UsuarioRepository from "../../seguridad/usuario/usuario.repository.js";
import { HistoriaMedica } from "./historia_medica.model.js";

const toModel = (dbObject) => {
  if (!dbObject) return null;
  return new HistoriaMedica(
    dbObject.id,
    dbObject.paciente_nombre,
    dbObject.doctor_nombre,
    dbObject.cita_id,
    dbObject.fecha_historia,
    dbObject.titulo,
    dbObject.notas
  );
};

const HistoriaMedicaService = {
  getAllHistoriasByPaciente: async (paciente_id) => {
    const dbHistorias = await HistoriaMedicaRepository.findByPacienteId(
      paciente_id
    );
    // Aquí el modelo es un poco diferente ya que no necesitamos repetir el nombre del paciente
    return dbHistorias.map((h) => ({
      id: h.id,
      cita_id: h.cita_id,
      fecha_historia: h.fecha_historia,
      titulo: h.titulo,
      notas: h.notas,
      doctor_nombre: h.doctor_nombre,
    }));
  },

  createHistoria: async (historiaData) => {
    const paciente = await UsuarioRepository.findById(historiaData.paciente_id);
    const doctor = await UsuarioRepository.findById(historiaData.doctor_id);
    if (!paciente || paciente.rol !== "paciente")
      throw new Error("ID de paciente inválido.");
    if (!doctor || doctor.rol !== "doctor")
      throw new Error("ID de doctor inválido.");

    const newId = await HistoriaMedicaRepository.create(historiaData);
    const dbHistoria = await HistoriaMedicaRepository.findById(newId);
    return toModel(dbHistoria);
  },

  updateHistoria: async (id, historiaData) => {
    const affectedRows = await HistoriaMedicaRepository.update(
      id,
      historiaData
    );
    if (affectedRows === 0) return null;
    const dbHistoria = await HistoriaMedicaRepository.findById(id);
    return toModel(dbHistoria);
  },

  deleteHistoria: async (id) => {
    return (await HistoriaMedicaRepository.remove(id)) > 0;
  },
};

export default HistoriaMedicaService;
