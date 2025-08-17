import { Router } from "express";
import UsuarioController from "../modulos/seguridad/usuario/usuario.controller.js";
import AuthController from "../modulos/seguridad/auth/auth.controller.js";

const router = Router();

router.post("/login", AuthController.login);
router.get("/usuarios", UsuarioController.obtenerTodos);
router.get("/usuarios/:id", UsuarioController.obtenerPorId);
router.post("/usuarios", UsuarioController.crear);
router.put("/usuarios/:id", UsuarioController.actualizar);
router.delete("/usuarios/:id", UsuarioController.eliminar);

export default router;
