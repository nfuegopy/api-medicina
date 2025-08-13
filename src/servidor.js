import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mainRouter from "./routes/index.js";

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.API_PORT || 9030;

// Middlewares
app.use(cors()); // Permite solicitudes de otros orígenes
app.use(express.json()); // Permite al servidor entender JSON

// Ruta principal de la API
app.use("/api", mainRouter);

// Ruta de bienvenida
app.get("/", (req, res) => {
  res.send("¡API del Consultorio funcionando!");
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
