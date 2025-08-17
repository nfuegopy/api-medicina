import { Router } from "express";
import TratamientoController from "../modulos/referenciales/tratamiento/tratamiento.controller.js";
import MedicamentoController from "../modulos/referenciales/medicamento/medicamento.controller.js";

const router = Router();

// Rutas para el CRUD de Tratamientos
router.get("/tratamientos", TratamientoController.obtenerTodos);
router.get("/tratamientos/:id", TratamientoController.obtenerPorId);
router.post("/tratamientos", TratamientoController.crear);
router.put("/tratamientos/:id", TratamientoController.actualizar);
router.delete("/tratamientos/:id", TratamientoController.eliminar);
router.post("/tratamientos/bulk", TratamientoController.crearVarios);

//Rutas de Medicamentos
router.post("/medicamentos/bulk", MedicamentoController.crearVarios);
router.get("/medicamentos", MedicamentoController.obtenerTodos);
router.get("/medicamentos/:id", MedicamentoController.obtenerPorId);
router.post("/medicamentos", MedicamentoController.crear);
router.put("/medicamentos/:id", MedicamentoController.actualizar);
router.delete("/medicamentos/:id", MedicamentoController.eliminar);

export default router;
