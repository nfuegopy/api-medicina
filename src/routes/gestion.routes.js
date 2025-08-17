import { Router } from "express";
import HorarioDoctorController from "../modulos/gestion/horario_doctor/horario_doctor.controller.js";
import PacienteController from "../modulos/gestion/paciente/paciente.controller.js";
import CitaController from "../modulos/gestion/cita/cita.controller.js";
import HistoriaMedicaController from "../modulos/gestion/historia_medica/historia_medica.controller.js";
import RecetaController from "../modulos/gestion/receta/receta.controller.js";
import FacturacionController from "../modulos/gestion/facturacion/facturacion.controller.js";

const router = Router();

router.get("/horarios", HorarioDoctorController.obtenerTodos);
router.get(
  "/horarios/doctor/:id_doctor",
  HorarioDoctorController.obtenerPorDoctor
);
router.post("/horarios", HorarioDoctorController.crear);
router.put("/horarios/:id", HorarioDoctorController.actualizar);
router.delete("/horarios/:id", HorarioDoctorController.eliminar);

// Rutas para el CRUD de Pacientes <-- AÑADIR ESTE BLOQUE
router.get("/pacientes", PacienteController.obtenerTodos);
router.get("/pacientes/:id", PacienteController.obtenerPorId);
router.post("/pacientes", PacienteController.crear);
router.put("/pacientes/:id", PacienteController.actualizar);
// Nota: Para eliminar, se usa el endpoint DELETE /api/seguridad/usuarios/:id

// Rutas para Citas (Públicas)
router.get("/citas", CitaController.obtenerTodas);
router.post("/citas", CitaController.crear);

//Historia medical
router.get(
  "/historias/paciente/:id_paciente",
  HistoriaMedicaController.obtenerPorPaciente
);
router.post("/historias", HistoriaMedicaController.crear);
router.put("/historias/:id", HistoriaMedicaController.actualizar);
router.delete("/historias/:id", HistoriaMedicaController.eliminar);

// Rutas para Recetas y sus Medicamentos <-- AÑADIR ESTE BLOQUE
router.post("/recetas", RecetaController.crearReceta);
router.get("/recetas/:id_receta", RecetaController.obtenerRecetaCompleta);
router.post(
  "/recetas/:id_receta/medicamentos",
  RecetaController.agregarMedicamento
);

// Rutas para Facturación <-- AÑADIR ESTE BLOQUE
router.post("/facturas", FacturacionController.crearFactura);
router.get(
  "/facturas/:id_factura",
  FacturacionController.obtenerFacturaCompleta
);
router.post("/facturas/:id_factura/items", FacturacionController.agregarItem);

export default router;
