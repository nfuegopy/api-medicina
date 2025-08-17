import TratamientoRepository from "./tratamiento.repository.js";
import { Tratamiento } from "./tratamiento.model.js";

// Función para convertir un objeto de la BD a una instancia del modelo
const toModel = (dbObject) => {
  return new Tratamiento(
    dbObject.id,
    dbObject.nombre,
    dbObject.descripcion,
    dbObject.precio_base
  );
};

const TratamientoService = {
  getAllTratamientos: async () => {
    const dbTratamientos = await TratamientoRepository.findAll();
    // Convertimos cada objeto de la BD a nuestro modelo
    return dbTratamientos.map(toModel);
  },

  getTratamientoById: async (id) => {
    const dbTratamiento = await TratamientoRepository.findById(id);
    return dbTratamiento ? toModel(dbTratamiento) : null;
  },

  createTratamiento: async (nombre, descripcion, precio_base) => {
    if (!nombre || precio_base === undefined) {
      throw new Error("El nombre y el precio base son requeridos.");
    }
    if (isNaN(precio_base) || precio_base < 0) {
      throw new Error("El precio base debe ser un número positivo.");
    }
    const newTratamientoId = await TratamientoRepository.create(
      nombre,
      descripcion,
      precio_base
    );
    return await TratamientoRepository.findById(newTratamientoId).then(toModel);
  },

  updateTratamiento: async (id, nombre, descripcion, precio_base) => {
    if (!nombre || precio_base === undefined) {
      throw new Error("El nombre y el precio base son requeridos.");
    }
    const affectedRows = await TratamientoRepository.update(
      id,
      nombre,
      descripcion,
      precio_base
    );
    if (affectedRows === 0) return null;
    return await TratamientoRepository.findById(id).then(toModel);
  },

  deleteTratamiento: async (id) => {
    const affectedRows = await TratamientoRepository.remove(id);
    return affectedRows > 0;
  },

  createTratamientos: async (tratamientos) => {
    if (!Array.isArray(tratamientos) || tratamientos.length === 0) {
      throw new Error("Se requiere un array de tratamientos.");
    }
    for (const t of tratamientos) {
      if (!t.nombre || t.precio_base === undefined) {
        throw new Error(
          "Cada tratamiento debe tener un nombre y un precio_base."
        );
      }
    }
    return await TratamientoRepository.createMany(tratamientos);
  },
};

export default TratamientoService;
