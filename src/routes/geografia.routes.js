import { Router } from "express";
import PaisController from "../modulos/referenciales/geografia/pais/pais.controller.js";
import DepartamentoController from "../modulos/referenciales/geografia/departamento/departamento.controller.js";
import CiudadController from "../modulos/referenciales/geografia/ciudad/ciudad.controller.js"; // <-- IMPORTAR

const router = Router();

// Rutas para el CRUD de Países
router.post("/paises/bulk", PaisController.crearVarios);
router.get("/paises", PaisController.obtenerTodos);
router.get("/paises/:id", PaisController.obtenerPorId);
router.post("/paises", PaisController.crear);
router.put("/paises/:id", PaisController.actualizar);
router.delete("/paises/:id", PaisController.eliminar);

// Rutas para el CRUD de Departamentos
router.post("/departamentos/bulk", DepartamentoController.crearVarios);
router.get("/departamentos", DepartamentoController.obtenerTodos);
router.get("/departamentos/:id", DepartamentoController.obtenerPorId);
router.post("/departamentos", DepartamentoController.crear);
router.put("/departamentos/:id", DepartamentoController.actualizar);
router.delete("/departamentos/:id", DepartamentoController.eliminar);

// Rutas para el CRUD de Ciudades
router.post("/ciudades/bulk", CiudadController.crearVarios);
router.get("/ciudades", CiudadController.obtenerTodos);
router.get("/ciudades/:id", CiudadController.obtenerPorId);
router.post("/ciudades", CiudadController.crear);
router.put("/ciudades/:id", CiudadController.actualizar);
router.delete("/ciudades/:id", CiudadController.eliminar);
export default router;
