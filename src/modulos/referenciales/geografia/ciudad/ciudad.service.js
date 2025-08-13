import CiudadRepository from "./ciudad.repository.js";

const CiudadService = {
  getAllCiudades: async () => {
    return await CiudadRepository.findAll();
  },

  getCiudadById: async (id) => {
    return await CiudadRepository.findById(id);
  },

  createCiudad: async (nombre, departamento_id) => {
    if (!nombre || !departamento_id) {
      throw new Error("El nombre y el ID del departamento son requeridos.");
    }
    const newCiudadId = await CiudadRepository.create(nombre, departamento_id);
    return await CiudadRepository.findById(newCiudadId);
  },

  updateCiudad: async (id, nombre, departamento_id) => {
    if (!nombre || !departamento_id) {
      throw new Error("El nombre y el ID del departamento son requeridos.");
    }
    const affectedRows = await CiudadRepository.update(
      id,
      nombre,
      departamento_id
    );
    if (affectedRows === 0) return null;
    return await CiudadRepository.findById(id);
  },

  deleteCiudad: async (id) => {
    const affectedRows = await CiudadRepository.remove(id);
    return affectedRows > 0;
  },

  createCiudades: async (ciudades) => {
    if (!Array.isArray(ciudades) || ciudades.length === 0) {
      throw new Error("Se requiere un array de ciudades.");
    }
    for (const ciudad of ciudades) {
      if (!ciudad.nombre || !ciudad.departamento_id) {
        throw new Error(
          "Cada ciudad debe tener un nombre y un departamento_id."
        );
      }
    }
    return await CiudadRepository.createMany(ciudades);
  },
};

export default CiudadService;
