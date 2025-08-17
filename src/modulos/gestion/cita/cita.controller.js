import CitaService from "./cita.service.js";

const CitaController = {
  obtenerTodas: async (req, res) => {
    try {
      const citas = await CitaService.getAllCitas();
      res.status(200).json(citas);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const nuevaCita = await CitaService.createCita(req.body);
      res.status(201).json(nuevaCita);
    } catch (error) {
      res
        .status(error.message.includes("Ya existe una cita") ? 409 : 400)
        .json({ message: error.message });
    }
  },
};

export default CitaController;
