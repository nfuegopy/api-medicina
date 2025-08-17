import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UsuarioRepository from "../usuario/usuario.repository.js";

const AuthService = {
  login: async (email, contrasena) => {
    // 1. Buscar al usuario por su email
    const usuario = await UsuarioRepository.findByEmail(email);
    if (!usuario) {
      // Si el usuario no existe, lanzamos un error
      throw new Error("Credenciales inválidas.");
    }

    // 2. Comparar la contraseña proporcionada con la hasheada en la BD
    const esContrasenaValida = await bcrypt.compare(
      contrasena,
      usuario.contrasena
    );
    if (!esContrasenaValida) {
      // Si las contraseñas no coinciden, lanzamos el mismo error
      throw new Error("Credenciales inválidas.");
    }

    // 3. Si todo es correcto, generamos el JWT
    const payload = {
      id: usuario.id,
      nombre: usuario.nombre_completo,
      rol: usuario.rol,
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "8h" } // El token expirará en 8 horas
    );

    // 4. Devolvemos el token
    return { token };
  },
};

export default AuthService;
