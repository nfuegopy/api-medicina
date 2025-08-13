import { Router } from "express";
import geografiaRouter from "./geografia.routes.js";

const router = Router();

// Cuando una petición llegue a /geografia, será manejada por geografiaRouter
router.use("/geografia", geografiaRouter);
// Aquí se agregarían otras rutas, ej: router.use('/citas', citasRouter);

export default router;
