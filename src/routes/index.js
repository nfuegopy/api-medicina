import { Router } from "express";
import geografiaRouter from "./geografia.routes.js";
import referencialesRouter from "./referenciales.routes.js";
import seguridadRouter from "./seguridad.routes.js";
import gestionRouter from "./gestion.routes.js";
const router = Router();

router.use("/geografia", geografiaRouter);
router.use("/referenciales", referencialesRouter);
router.use("/seguridad", seguridadRouter);
router.use("/gestion", gestionRouter);

export default router;
