import MedicamentoRepository from "./medicamento.repository.js";
import { Medicamento } from "./medicamento.model.js";

const toModel = (dbObject) => {
  return new Medicamento(
    dbObject.id,
    dbObject.nombre_comercial,
    dbObject.nombre_generico,
    dbObject.notas
  );
};

const MedicamentoService = {
  getAllMedicamentos: async () => {
    const dbMedicamentos = await MedicamentoRepository.findAll();
    return dbMedicamentos.map(toModel);
  },

  getMedicamentoById: async (id) => {
    const dbMedicamento = await MedicamentoRepository.findById(id);
    return dbMedicamento ? toModel(dbMedicamento) : null;
  },

  createMedicamento: async (nombre_comercial, nombre_generico, notas) => {
    if (!nombre_comercial || !nombre_generico) {
      throw new Error("El nombre comercial y genérico son requeridos.");
    }
    const newId = await MedicamentoRepository.create(
      nombre_comercial,
      nombre_generico,
      notas
    );
    return await MedicamentoRepository.findById(newId).then(toModel);
  },

  updateMedicamento: async (id, nombre_comercial, nombre_generico, notas) => {
    if (!nombre_comercial || !nombre_generico) {
      throw new Error("El nombre comercial y genérico son requeridos.");
    }
    const affectedRows = await MedicamentoRepository.update(
      id,
      nombre_comercial,
      nombre_generico,
      notas
    );
    if (affectedRows === 0) return null;
    return await MedicamentoRepository.findById(id).then(toModel);
  },

  deleteMedicamento: async (id) => {
    const affectedRows = await MedicamentoRepository.remove(id);
    return affectedRows > 0;
  },

  createMedicamentos: async (medicamentos) => {
    if (!Array.isArray(medicamentos) || medicamentos.length === 0) {
      throw new Error("Se requiere un array de medicamentos.");
    }
    for (const m of medicamentos) {
      if (!m.nombre_comercial || !m.nombre_generico) {
        throw new Error(
          "Cada medicamento debe tener un nombre comercial y genérico."
        );
      }
    }
    return await MedicamentoRepository.createMany(medicamentos);
  },
};

export default MedicamentoService;
