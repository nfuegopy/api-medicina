import UsuarioService from "./usuario.service.js";

const UsuarioController = {
  obtenerTodos: async (req, res) => {
    try {
      const usuarios = await UsuarioService.getAllUsuarios();
      res.status(200).json(usuarios);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  obtenerPorId: async (req, res) => {
    try {
      const usuario = await UsuarioService.getUsuarioById(req.params.id);
      if (!usuario) {
        return res.status(404).json({ message: "Usuario no encontrado." });
      }
      res.status(200).json(usuario);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  crear: async (req, res) => {
    try {
      const nuevoUsuario = await UsuarioService.createUsuario(req.body);
      res.status(201).json(nuevoUsuario);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  actualizar: async (req, res) => {
    try {
      const usuarioActualizado = await UsuarioService.updateUsuario(
        req.params.id,
        req.body
      );
      if (!usuarioActualizado) {
        return res.status(404).json({ message: "Usuario no encontrado." });
      }
      res.status(200).json(usuarioActualizado);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  eliminar: async (req, res) => {
    try {
      const resultado = await UsuarioService.deleteUsuario(req.params.id);
      if (!resultado) {
        return res.status(404).json({ message: "Usuario no encontrado." });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default UsuarioController;
