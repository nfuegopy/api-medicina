import CiudadService from "./ciudad.service.js";

const CiudadController = {
  obtenerTodos: async (req, res) => {
    try {
      const ciudades = await CiudadService.getAllCiudades();
      res.status(200).json(ciudades);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  obtenerPorId: async (req, res) => {
    try {
      const ciudad = await CiudadService.getCiudadById(req.params.id);
      if (!ciudad) {
        return res.status(404).json({ message: "Ciudad no encontrada." });
      }
      res.status(200).json(ciudad);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const { nombre, departamento_id } = req.body;
      const nuevaCiudad = await CiudadService.createCiudad(
        nombre,
        departamento_id
      );
      res.status(201).json(nuevaCiudad);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  actualizar: async (req, res) => {
    try {
      const { nombre, departamento_id } = req.body;
      const ciudadActualizada = await CiudadService.updateCiudad(
        req.params.id,
        nombre,
        departamento_id
      );
      if (!ciudadActualizada) {
        return res.status(404).json({ message: "Ciudad no encontrada." });
      }
      res.status(200).json(ciudadActualizada);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  eliminar: async (req, res) => {
    try {
      const resultado = await CiudadService.deleteCiudad(req.params.id);
      if (!resultado) {
        return res.status(404).json({ message: "Ciudad no encontrada." });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crearVarios: async (req, res) => {
    try {
      const ciudadesCreadasCount = await CiudadService.createCiudades(req.body);
      res.status(201).json({
        message: `${ciudadesCreadasCount} ciudades creadas exitosamente.`,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
};

export default CiudadController;
