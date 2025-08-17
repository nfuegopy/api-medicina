import MedicamentoService from "./medicamento.service.js";

const MedicamentoController = {
  obtenerTodos: async (req, res) => {
    try {
      const medicamentos = await MedicamentoService.getAllMedicamentos();
      res.status(200).json(medicamentos);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  obtenerPorId: async (req, res) => {
    try {
      const medicamento = await MedicamentoService.getMedicamentoById(
        req.params.id
      );
      if (!medicamento) {
        return res.status(404).json({ message: "Medicamento no encontrado." });
      }
      res.status(200).json(medicamento);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const { nombre_comercial, nombre_generico, notas } = req.body;
      const nuevoMedicamento = await MedicamentoService.createMedicamento(
        nombre_comercial,
        nombre_generico,
        notas
      );
      res.status(201).json(nuevoMedicamento);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  actualizar: async (req, res) => {
    try {
      const { nombre_comercial, nombre_generico, notas } = req.body;
      const medActualizado = await MedicamentoService.updateMedicamento(
        req.params.id,
        nombre_comercial,
        nombre_generico,
        notas
      );
      if (!medActualizado) {
        return res.status(404).json({ message: "Medicamento no encontrado." });
      }
      res.status(200).json(medActualizado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  eliminar: async (req, res) => {
    try {
      const resultado = await MedicamentoService.deleteMedicamento(
        req.params.id
      );
      if (!resultado) {
        return res.status(404).json({ message: "Medicamento no encontrado." });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crearVarios: async (req, res) => {
    try {
      const count = await MedicamentoService.createMedicamentos(req.body);
      res.status(201).json({
        message: `${count} medicamentos creados exitosamente.`,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
};

export default MedicamentoController;
