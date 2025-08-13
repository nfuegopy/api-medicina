import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// Creamos un pool de conexiones para reutilizarlas y mejorar el rendimiento
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10, // Número máximo de conexiones en el pool
  queueLimit: 0,
});

// Mensaje de confirmación si el pool se crea exitosamente
console.log("Pool de conexiones a la base de datos creado exitosamente.");

export default pool;
