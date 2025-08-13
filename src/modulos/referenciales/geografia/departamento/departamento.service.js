import DepartamentoRepository from "./departamento.repository.js";

const DepartamentoService = {
  getAllDepartamentos: async () => {
    return await DepartamentoRepository.findAll();
  },

  getDepartamentoById: async (id) => {
    return await DepartamentoRepository.findById(id);
  },

  createDepartamento: async (nombre, pais_id) => {
    if (!nombre || !pais_id) {
      throw new Error("El nombre y el ID del país son requeridos.");
    }
    const newDeptoId = await DepartamentoRepository.create(nombre, pais_id);
    return await DepartamentoRepository.findById(newDeptoId);
  },

  updateDepartamento: async (id, nombre, pais_id) => {
    if (!nombre || !pais_id) {
      throw new Error("El nombre y el ID del país son requeridos.");
    }
    const affectedRows = await DepartamentoRepository.update(
      id,
      nombre,
      pais_id
    );
    if (affectedRows === 0) return null;
    return await DepartamentoRepository.findById(id);
  },

  deleteDepartamento: async (id) => {
    const affectedRows = await DepartamentoRepository.remove(id);
    return affectedRows > 0;
  },

  createDepartamentos: async (departamentos) => {
    if (!Array.isArray(departamentos) || departamentos.length === 0) {
      throw new Error("Se requiere un array de departamentos.");
    }
    // Validar que cada objeto tenga nombre y pais_id
    for (const depto of departamentos) {
      if (!depto.nombre || !depto.pais_id) {
        throw new Error("Cada departamento debe tener un nombre y un pais_id.");
      }
    }
    return await DepartamentoRepository.createMany(departamentos);
  },
};

export default DepartamentoService;
