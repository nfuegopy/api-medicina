import RecetaService from "./receta.service.js";

const RecetaController = {
  crearReceta: async (req, res) => {
    try {
      const nuevaReceta = await RecetaService.createReceta(req.body);
      res.status(201).json(nuevaReceta);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  agregarMedicamento: async (req, res) => {
    try {
      const receta_id = req.params.id_receta;
      const detalleData = { ...req.body, receta_id };
      const resultado = await RecetaService.addMedicamentoToReceta(detalleData);
      res.status(201).json(resultado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  obtenerRecetaCompleta: async (req, res) => {
    try {
      const receta = await RecetaService.getRecetaCompletaById(
        req.params.id_receta
      );
      if (!receta) {
        return res.status(404).json({ message: "Receta no encontrada." });
      }
      res.status(200).json(receta);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default RecetaController;
