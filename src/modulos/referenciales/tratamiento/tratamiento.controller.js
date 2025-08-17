import TratamientoService from "./tratamiento.service.js";

const TratamientoController = {
  obtenerTodos: async (req, res) => {
    try {
      const tratamientos = await TratamientoService.getAllTratamientos();
      res.status(200).json(tratamientos);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  obtenerPorId: async (req, res) => {
    try {
      const tratamiento = await TratamientoService.getTratamientoById(
        req.params.id
      );
      if (!tratamiento) {
        return res.status(404).json({ message: "Tratamiento no encontrado." });
      }
      res.status(200).json(tratamiento);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const { nombre, descripcion, precio_base } = req.body;
      const nuevoTratamiento = await TratamientoService.createTratamiento(
        nombre,
        descripcion,
        precio_base
      );
      res.status(201).json(nuevoTratamiento);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  actualizar: async (req, res) => {
    try {
      const { nombre, descripcion, precio_base } = req.body;
      const tratamientoActualizado = await TratamientoService.updateTratamiento(
        req.params.id,
        nombre,
        descripcion,
        precio_base
      );
      if (!tratamientoActualizado) {
        return res.status(404).json({ message: "Tratamiento no encontrado." });
      }
      res.status(200).json(tratamientoActualizado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  eliminar: async (req, res) => {
    try {
      const resultado = await TratamientoService.deleteTratamiento(
        req.params.id
      );
      if (!resultado) {
        return res.status(404).json({ message: "Tratamiento no encontrado." });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crearVarios: async (req, res) => {
    try {
      const count = await TratamientoService.createTratamientos(req.body);
      res.status(201).json({
        message: `${count} tratamientos creados exitosamente.`,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
};

export default TratamientoController;
