import DepartamentoService from "./departamento.service.js";

const DepartamentoController = {
  obtenerTodos: async (req, res) => {
    try {
      const departamentos = await DepartamentoService.getAllDepartamentos();
      res.status(200).json(departamentos);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  obtenerPorId: async (req, res) => {
    try {
      const departamento = await DepartamentoService.getDepartamentoById(
        req.params.id
      );
      if (!departamento) {
        return res.status(404).json({ message: "Departamento no encontrado." });
      }
      res.status(200).json(departamento);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const { nombre, pais_id } = req.body;
      const nuevoDepto = await DepartamentoService.createDepartamento(
        nombre,
        pais_id
      );
      res.status(201).json(nuevoDepto);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  actualizar: async (req, res) => {
    try {
      const { nombre, pais_id } = req.body;
      const deptoActualizado = await DepartamentoService.updateDepartamento(
        req.params.id,
        nombre,
        pais_id
      );
      if (!deptoActualizado) {
        return res.status(404).json({ message: "Departamento no encontrado." });
      }
      res.status(200).json(deptoActualizado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  eliminar: async (req, res) => {
    try {
      const resultado = await DepartamentoService.deleteDepartamento(
        req.params.id
      );
      if (!resultado) {
        return res.status(404).json({ message: "Departamento no encontrado." });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crearVarios: async (req, res) => {
    try {
      const deptoCreadosCount = await DepartamentoService.createDepartamentos(
        req.body
      );
      res.status(201).json({
        message: `${deptoCreadosCount} departamentos creados exitosamente.`,
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
};

export default DepartamentoController;
