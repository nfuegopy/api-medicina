import pool from "../../../config/database.js";

const UsuarioRepository = {
  findAll: async () => {
    const [rows] = await pool.query(
      "SELECT id, nombre_completo, email, telefono, rol, fecha_creacion FROM usuarios"
    );
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.query(
      "SELECT id, nombre_completo, email, telefono, rol, fecha_creacion FROM usuarios WHERE id = ?",
      [id]
    );
    return rows[0];
  },

  findByEmail: async (email) => {
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [
      email,
    ]);
    return rows[0];
  },

  create: async (usuario) => {
    const { nombre_completo, email, contrasena, telefono, rol } = usuario;
    const [result] = await pool.query(
      "INSERT INTO usuarios (nombre_completo, email, contrasena, telefono, rol) VALUES (?, ?, ?, ?, ?)",
      [nombre_completo, email, contrasena, telefono, rol]
    );
    return result.insertId;
  },

  update: async (id, usuario) => {
    const { nombre_completo, email, telefono, rol } = usuario;
    const [result] = await pool.query(
      "UPDATE usuarios SET nombre_completo = ?, email = ?, telefono = ?, rol = ? WHERE id = ?",
      [nombre_completo, email, telefono, rol, id]
    );
    return result.affectedRows;
  },

  updatePassword: async (id, contrasena) => {
    const [result] = await pool.query(
      "UPDATE usuarios SET contrasena = ? WHERE id = ?",
      [contrasena, id]
    );
    return result.affectedRows;
  },

  remove: async (id) => {
    const [result] = await pool.query("DELETE FROM usuarios WHERE id = ?", [
      id,
    ]);
    return result.affectedRows;
  },
};

export default UsuarioRepository;
