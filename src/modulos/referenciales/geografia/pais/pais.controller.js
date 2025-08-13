import PaisService from "./pais.service.js";

const PaisController = {
  // GET /paises
  obtenerTodos: async (req, res) => {
    try {
      const paises = await PaisService.getAllPaises();
      res.status(200).json(paises);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // GET /paises/:id
  obtenerPorId: async (req, res) => {
    try {
      const pais = await PaisService.getPaisById(req.params.id);
      if (!pais) {
        return res.status(404).json({ message: "País no encontrado." });
      }
      res.status(200).json(pais);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // POST /paises
  crear: async (req, res) => {
    try {
      const nuevoPais = await PaisService.createPais(req.body.nombre);
      res.status(201).json(nuevoPais); // 201 Created
    } catch (error) {
      res.status(400).json({ message: error.message }); // 400 Bad Request
    }
  },

  // PUT /paises/:id
  actualizar: async (req, res) => {
    try {
      const paisActualizado = await PaisService.updatePais(
        req.params.id,
        req.body.nombre
      );
      if (!paisActualizado) {
        return res.status(404).json({ message: "País no encontrado." });
      }
      res.status(200).json(paisActualizado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  // DELETE /paises/:id
  eliminar: async (req, res) => {
    try {
      const resultado = await PaisService.deletePais(req.params.id);
      if (!resultado) {
        return res.status(404).json({ message: "País no encontrado." });
      }
      res.status(204).send(); // 204 No Content
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crearVarios: async (req, res) => {
    try {
      // El array de países viene en el cuerpo (body) de la petición
      const paisesCreadosCount = await PaisService.createPaises(req.body);
      res.status(201).json({
        message: `${paisesCreadosCount} países creados exitosamente.`,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
};

export default PaisController;
