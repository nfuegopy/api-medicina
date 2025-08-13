import PaisRepository from "./pais.repository.js";

const PaisService = {
  getAllPaises: async () => {
    return await PaisRepository.findAll();
  },

  getPaisById: async (id) => {
    return await PaisRepository.findById(id);
  },

  createPais: async (nombre) => {
    // Validación básica
    if (!nombre || nombre.trim() === "") {
      throw new Error("El nombre del país no puede estar vacío.");
    }
    const newPaisId = await PaisRepository.create(nombre);
    return await PaisRepository.findById(newPaisId); // Devolvemos el objeto completo
  },

  updatePais: async (id, nombre) => {
    // Validación básica
    if (!nombre || nombre.trim() === "") {
      throw new Error("El nombre del país no puede estar vacío.");
    }
    const affectedRows = await PaisRepository.update(id, nombre);
    if (affectedRows === 0) {
      return null; // Indica que no se encontró el país para actualizar
    }
    return await PaisRepository.findById(id);
  },

  deletePais: async (id) => {
    const affectedRows = await PaisRepository.remove(id);
    return affectedRows > 0; // Devuelve true si se eliminó, false si no se encontró
  },

  createPaises: async (paises) => {
    // Validación: nos aseguramos de que 'paises' sea un array y no esté vacío
    if (!Array.isArray(paises) || paises.length === 0) {
      throw new Error("Se requiere un array de países.");
    }
    return await PaisRepository.createMany(paises);
  },
};

export default PaisService;
