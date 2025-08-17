import PacienteService from "./paciente.service.js";

const PacienteController = {
  obtenerTodos: async (req, res) => {
    try {
      const pacientes = await PacienteService.getAllPacientes();
      res.status(200).json(pacientes);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  obtenerPorId: async (req, res) => {
    try {
      const paciente = await PacienteService.getPacienteById(req.params.id);
      if (!paciente) {
        return res.status(404).json({ message: "Paciente no encontrado." });
      }
      res.status(200).json(paciente);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const nuevoPaciente = await PacienteService.createPaciente(req.body);
      res.status(201).json(nuevoPaciente);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  actualizar: async (req, res) => {
    try {
      const pacienteActualizado = await PacienteService.updatePaciente(
        req.params.id,
        req.body
      );
      if (!pacienteActualizado) {
        return res.status(404).json({ message: "Paciente no encontrado." });
      }
      res.status(200).json(pacienteActualizado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
};

export default PacienteController;
