import AuthService from "./auth.service.js";

const AuthController = {
  login: async (req, res) => {
    try {
      const { email, contrasena } = req.body;
      if (!email || !contrasena) {
        return res
          .status(400)
          .json({ message: "El email y la contraseña son requeridos." });
      }

      const resultado = await AuthService.login(email, contrasena);
      res.status(200).json(resultado);
    } catch (error) {
      // Para errores de "Credenciales inválidas", respondemos con 401 Unauthorized
      res.status(401).json({ message: error.message });
    }
  },
};

export default AuthController;
