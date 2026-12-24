const mysql = require("mysql2/promise");

let pool = null;
let lista = null;

function configurada() {
  return Boolean(process.env.DB_HOST && process.env.DB_NAME && process.env.DB_USER);
}

function conexion() {
  pool ??= mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: process.env.DB_SIN_TLS ? undefined : { rejectUnauthorized: true },
    connectionLimit: 4,
    connectTimeout: 8000,
    charset: "utf8mb4"
  });
  return pool;
}

async function preparar() {
  if (!configurada()) throw new Error("Faltan variables DB_*");
  lista ??= conexion()
    .query(`CREATE TABLE IF NOT EXISTS chequeo_21719_contactos (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      nombre VARCHAR(100) NOT NULL,
      correo VARCHAR(254) NOT NULL,
      empresa VARCHAR(120) NULL,
      puntaje TINYINT UNSIGNED NOT NULL,
      brechas VARCHAR(300) NOT NULL,
      consentimiento TEXT NOT NULL
    ) CHARACTER SET utf8mb4`)
    .catch((e) => {
      lista = null;
      throw e;
    });
  await lista;
}

async function guardar(c) {
  await preparar();
  await conexion().execute(
    "INSERT INTO chequeo_21719_contactos (nombre, correo, empresa, puntaje, brechas, consentimiento) VALUES (?, ?, ?, ?, ?, ?)",
    [c.nombre, c.correo, c.empresa || null, c.puntaje, c.brechas, c.consentimiento]
  );
}

// Plazo declarado en la política de privacidad: 12 meses desde el chequeo.
async function borrarVencidos() {
  await preparar();
  const [r] = await conexion().query(
    "DELETE FROM chequeo_21719_contactos WHERE creado < NOW() - INTERVAL 12 MONTH"
  );
  return r.affectedRows;
}

async function comprobar() {
  await preparar();
  await conexion().query("SELECT 1");
}

module.exports = { guardar, borrarVencidos, comprobar };
