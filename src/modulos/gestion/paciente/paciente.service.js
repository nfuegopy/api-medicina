import PacienteRepository from "./paciente.repository.js";
import UsuarioService from "../../seguridad/usuario/usuario.service.js";
import { Paciente } from "./paciente.model.js";

const toModel = (dbObject) => {
  if (!dbObject) return null;
  return new Paciente(
    dbObject.id,
    dbObject.nombre_completo,
    dbObject.email,
    dbObject.telefono,
    dbObject.fecha_nacimiento,
    dbObject.genero,
    dbObject.direccion,
    dbObject.ciudad_nombre,
    dbObject.notas_medicas
  );
};

const PacienteService = {
  getAllPacientes: async () => {
    const dbPacientes = await PacienteRepository.findAll();
    return dbPacientes.map(toModel);
  },

  getPacienteById: async (id) => {
    const dbPaciente = await PacienteRepository.findById(id);
    return toModel(dbPaciente);
  },

  createPaciente: async (pacienteData) => {
    // 1. Crear el registro en la tabla 'usuarios'
    const usuarioData = {
      nombre_completo: pacienteData.nombre_completo,
      email: pacienteData.email,
      contrasena: pacienteData.contrasena,
      telefono: pacienteData.telefono,
      rol: "paciente", // Forzamos el rol a 'paciente'
    };
    const nuevoUsuario = await UsuarioService.createUsuario(usuarioData);

    // 2. Crear el registro en la tabla 'pacientes'
    const perfilPacienteData = {
      usuario_id: nuevoUsuario.id,
      fecha_nacimiento: pacienteData.fecha_nacimiento,
      genero: pacienteData.genero,
      direccion: pacienteData.direccion,
      ciudad_id: pacienteData.ciudad_id,
      notas_medicas: pacienteData.notas_medicas,
    };
    await PacienteRepository.create(perfilPacienteData);

    // 3. Devolver el perfil completo del paciente recién creado
    const dbPaciente = await PacienteRepository.findById(nuevoUsuario.id);
    return toModel(dbPaciente);
  },

  updatePaciente: async (id, pacienteData) => {
    // 1. Actualizar los datos del usuario
    const usuarioData = {
      nombre_completo: pacienteData.nombre_completo,
      email: pacienteData.email,
      telefono: pacienteData.telefono,
      // No incluimos rol ni contraseña aquí
    };
    await UsuarioService.updateUsuario(id, usuarioData);

    // 2. Actualizar los datos del perfil del paciente
    const perfilPacienteData = {
      fecha_nacimiento: pacienteData.fecha_nacimiento,
      genero: pacienteData.genero,
      direccion: pacienteData.direccion,
      ciudad_id: pacienteData.ciudad_id,
      notas_medicas: pacienteData.notas_medicas,
    };
    await PacienteRepository.update(id, perfilPacienteData);

    // 3. Devolver el perfil completo y actualizado
    const dbPaciente = await PacienteRepository.findById(id);
    return toModel(dbPaciente);
  },
  // Nota: Para eliminar un paciente, se debe llamar a UsuarioService.deleteUsuario(id)
};

export default PacienteService;
