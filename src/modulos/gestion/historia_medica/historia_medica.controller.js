import HistoriaMedicaService from "./historia_medica.service.js";

const HistoriaMedicaController = {
  obtenerPorPaciente: async (req, res) => {
    try {
      const historias = await HistoriaMedicaService.getAllHistoriasByPaciente(
        req.params.id_paciente
      );
      res.status(200).json(historias);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const nuevaHistoria = await HistoriaMedicaService.createHistoria(
        req.body
      );
      res.status(201).json(nuevaHistoria);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  actualizar: async (req, res) => {
    try {
      const historiaActualizada = await HistoriaMedicaService.updateHistoria(
        req.params.id,
        req.body
      );
      if (!historiaActualizada) {
        return res
          .status(404)
          .json({ message: "Registro de historia no encontrado." });
      }
      res.status(200).json(historiaActualizada);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  eliminar: async (req, res) => {
    try {
      const resultado = await HistoriaMedicaService.deleteHistoria(
        req.params.id
      );
      if (!resultado) {
        return res
          .status(404)
          .json({ message: "Registro de historia no encontrado." });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default HistoriaMedicaController;
