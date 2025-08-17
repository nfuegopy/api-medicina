import bcrypt from "bcrypt";
import UsuarioRepository from "./usuario.repository.js";
import { Usuario } from "./usuario.model.js";

const toModel = (dbObject) => {
  if (!dbObject) return null;
  return new Usuario(
    dbObject.id,
    dbObject.nombre_completo,
    dbObject.email,
    dbObject.telefono,
    dbObject.rol,
    dbObject.fecha_creacion
  );
};

const UsuarioService = {
  getAllUsuarios: async () => {
    const dbUsuarios = await UsuarioRepository.findAll();
    return dbUsuarios.map(toModel);
  },

  getUsuarioById: async (id) => {
    const dbUsuario = await UsuarioRepository.findById(id);
    return toModel(dbUsuario);
  },

  createUsuario: async (usuarioData) => {
    // 1. Hashear la contraseña
    const salt = await bcrypt.genSalt(10); // Genera un "salt" para mayor seguridad
    const contrasenaHasheada = await bcrypt.hash(usuarioData.contrasena, salt);

    // 2. Reemplazar la contraseña en texto plano por la hasheada
    const usuarioParaCrear = {
      ...usuarioData,
      contrasena: contrasenaHasheada,
    };

    // 3. Crear el usuario en la BD
    const newId = await UsuarioRepository.create(usuarioParaCrear);
    const dbUsuario = await UsuarioRepository.findById(newId);

    // 4. Devolver el usuario SIN la contraseña
    return toModel(dbUsuario);
  },

  updateUsuario: async (id, usuarioData) => {
    // Solo actualizamos los datos del perfil, no la contraseña aquí
    const affectedRows = await UsuarioRepository.update(id, usuarioData);
    if (affectedRows === 0) return null;

    // Si se proporcionó una nueva contraseña, la actualizamos por separado
    if (usuarioData.contrasena) {
      const salt = await bcrypt.genSalt(10);
      const contrasenaHasheada = await bcrypt.hash(
        usuarioData.contrasena,
        salt
      );
      await UsuarioRepository.updatePassword(id, contrasenaHasheada);
    }

    const dbUsuario = await UsuarioRepository.findById(id);
    return toModel(dbUsuario);
  },

  deleteUsuario: async (id) => {
    return (await UsuarioRepository.remove(id)) > 0;
  },
};

export default UsuarioService;
