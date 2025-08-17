import HorarioDoctorRepository from "./horario_doctor.repository.js";
import UsuarioRepository from "../../seguridad/usuario/usuario.repository.js";
import { HorarioDoctor } from "./horario_doctor.model.js";

const toModel = (dbObject) => {
  if (!dbObject) return null;
  return new HorarioDoctor(
    dbObject.id,
    dbObject.doctor_id,
    dbObject.dia_semana,
    dbObject.hora_inicio,
    dbObject.hora_fin,
    dbObject.doctor_nombre
  );
};

const HorarioDoctorService = {
  getAllHorarios: async () => {
    const dbHorarios = await HorarioDoctorRepository.findAll();
    return dbHorarios.map(toModel);
  },

  getHorariosByDoctorId: async (doctor_id) => {
    const dbHorarios = await HorarioDoctorRepository.findByDoctorId(doctor_id);
    return dbHorarios.map(toModel);
  },

  createHorario: async (horarioData) => {
    // Validación: El doctor_id debe existir y tener el rol 'doctor'
    const doctor = await UsuarioRepository.findById(horarioData.doctor_id);
    if (!doctor || doctor.rol !== "doctor") {
      throw new Error("El ID proporcionado no corresponde a un doctor válido.");
    }
    // Validación: El día de la semana debe ser válido (1-7)
    if (horarioData.dia_semana < 1 || horarioData.dia_semana > 7) {
      throw new Error(
        "El día de la semana debe ser un número entre 1 (Lunes) y 7 (Domingo)."
      );
    }

    const newId = await HorarioDoctorRepository.create(horarioData);
    const dbHorario = await HorarioDoctorRepository.findById(newId);
    return toModel(dbHorario);
  },

  updateHorario: async (id, horarioData) => {
    const affectedRows = await HorarioDoctorRepository.update(id, horarioData);
    if (affectedRows === 0) return null;
    const dbHorario = await HorarioDoctorRepository.findById(id);
    return toModel(dbHorario);
  },

  deleteHorario: async (id) => {
    return (await HorarioDoctorRepository.remove(id)) > 0;
  },
};

export default HorarioDoctorService;
