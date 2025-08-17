import CitaRepository from "./cita.repository.js";
import HorarioDoctorRepository from "../horario_doctor/horario_doctor.repository.js";
import UsuarioRepository from "../../seguridad/usuario/usuario.repository.js";
import { Cita } from "./cita.model.js";

const toModel = (dbObject) => {
  if (!dbObject) return null;
  return new Cita(
    dbObject.id,
    dbObject.paciente_id,
    dbObject.paciente_nombre,
    dbObject.doctor_id,
    dbObject.doctor_nombre,
    dbObject.fecha_cita,
    dbObject.hora_inicio,
    dbObject.hora_fin,
    dbObject.motivo,
    dbObject.estado
  );
};

const CitaService = {
  getAllCitas: async () => {
    const dbCitas = await CitaRepository.findAll();
    return dbCitas.map(toModel);
  },

  createCita: async (citaData) => {
    const paciente = await UsuarioRepository.findById(citaData.paciente_id);
    const doctor = await UsuarioRepository.findById(citaData.doctor_id);
    if (!paciente || paciente.rol !== "paciente")
      throw new Error("ID de paciente inválido.");
    if (!doctor || doctor.rol !== "doctor")
      throw new Error("ID de doctor inválido.");

    const fecha = new Date(citaData.fecha_cita + "T" + citaData.hora_inicio);
    const diaSemana = fecha.getUTCDay() === 0 ? 7 : fecha.getUTCDay();
    const horariosDoctor = await HorarioDoctorRepository.findByDoctorId(
      citaData.doctor_id
    );

    const horarioValido = horariosDoctor.find(
      (h) =>
        h.dia_semana === diaSemana &&
        citaData.hora_inicio >= h.hora_inicio &&
        citaData.hora_fin <= h.hora_fin
    );
    if (!horarioValido) {
      throw new Error(
        "La hora solicitada está fuera del horario de atención del doctor."
      );
    }

    const conflicto = await CitaRepository.findConflict(
      citaData.doctor_id,
      citaData.fecha_cita,
      citaData.hora_inicio,
      citaData.hora_fin
    );
    if (conflicto) {
      throw new Error(
        "Ya existe una cita programada en este horario para el doctor seleccionado."
      );
    }

    const newId = await CitaRepository.create(citaData);
    const dbCita = await CitaRepository.findById(newId);
    return toModel(dbCita);
  },
};

export default CitaService;
