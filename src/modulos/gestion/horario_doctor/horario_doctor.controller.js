import HorarioDoctorService from "./horario_doctor.service.js";

const HorarioDoctorController = {
  obtenerTodos: async (req, res) => {
    try {
      const horarios = await HorarioDoctorService.getAllHorarios();
      res.status(200).json(horarios);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  obtenerPorDoctor: async (req, res) => {
    try {
      const horarios = await HorarioDoctorService.getHorariosByDoctorId(
        req.params.id_doctor
      );
      res.status(200).json(horarios);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const nuevoHorario = await HorarioDoctorService.createHorario(req.body);
      res.status(201).json(nuevoHorario);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  actualizar: async (req, res) => {
    try {
      const horarioActualizado = await HorarioDoctorService.updateHorario(
        req.params.id,
        req.body
      );
      if (!horarioActualizado) {
        return res.status(404).json({ message: "Horario no encontrado." });
      }
      res.status(200).json(horarioActualizado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  eliminar: async (req, res) => {
    try {
      const resultado = await HorarioDoctorService.deleteHorario(req.params.id);
      if (!resultado) {
        return res.status(404).json({ message: "Horario no encontrado." });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default HorarioDoctorController;
