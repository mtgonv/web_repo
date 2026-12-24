const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const preguntas = require("./preguntas");
const { evaluar } = require("./evaluacion");
const base = require("./base");

const PORT = process.env.PORT || 3000;
const CONSENTIMIENTO =
  "Autorizo a Los Digitales Studio a guardar mi nombre, correo, empresa, puntaje y áreas pendientes para mostrarme el informe y contactarme sobre este resultado.";

const estatico = (archivo, tipo) => ({ cuerpo: fs.readFileSync(path.join(__dirname, "public", archivo)), tipo });
const ARCHIVOS = {
  "/": estatico("index.html", "text/html; charset=utf-8"),
  "/app.js": estatico("app.js", "text/javascript; charset=utf-8"),
  "/estilos.css": estatico("estilos.css", "text/css; charset=utf-8")
};
const PREGUNTAS_PUBLICAS = preguntas.map(({ id, area, pregunta, ayuda, noAplica }) => ({ id, area, pregunta, ayuda, noAplica }));

const CABECERAS = {
  "Content-Security-Policy":
    "default-src 'self'; img-src 'self' https://losdigitales.studio; base-uri 'none'; form-action 'self'; object-src 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Cache-Control": "no-cache"
};

function responder(res, codigo, cuerpo, tipo = "application/json; charset=utf-8") {
  const cabeceras = { ...CABECERAS, "Content-Type": tipo };
  if (!tipo.startsWith("text/")) cabeceras["X-Robots-Tag"] = "noindex";
  res.writeHead(codigo, cabeceras);
  res.end(typeof cuerpo === "string" || Buffer.isBuffer(cuerpo) ? cuerpo : JSON.stringify(cuerpo));
}

async function leerJson(req) {
  const partes = [];
  let total = 0;
  for await (const parte of req) {
    total += parte.length;
    if (total > 10000) return null;
    partes.push(parte);
  }
  try {
    return JSON.parse(Buffer.concat(partes).toString("utf8"));
  } catch {
    return null;
  }
}

// Límite simple de envíos por IP para frenar abusos del formulario.
const envios = new Map();
setInterval(() => envios.clear(), 10 * 60 * 1000).unref();
function excedido(req) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress).split(",")[0].trim();
  const n = (envios.get(ip) || 0) + 1;
  envios.set(ip, n);
  return n > 15;
}

const texto = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

async function atender(req, res) {
  const ruta = new URL(req.url, "http://local").pathname;

  if (req.method === "GET" || req.method === "HEAD") {
    if (ARCHIVOS[ruta]) return responder(res, 200, ARCHIVOS[ruta].cuerpo, ARCHIVOS[ruta].tipo);
    if (ruta === "/api/preguntas") return responder(res, 200, { preguntas: PREGUNTAS_PUBLICAS, consentimiento: CONSENTIMIENTO });
    if (ruta === "/salud") {
      try {
        await base.comprobar();
        return responder(res, 200, { app: "ok", base: "ok" });
      } catch (e) {
        console.error("Base de datos:", e.code || e.message);
        return responder(res, 200, { app: "ok", base: "error" });
      }
    }
    return responder(res, 404, { error: "No encontrado" });
  }

  if (req.method !== "POST") return responder(res, 405, { error: "Método no permitido" });

  const datos = await leerJson(req);
  const r = datos && evaluar(datos.respuestas);
  if (!r) return responder(res, 400, { error: "Faltan respuestas. Revisa el cuestionario." });

  if (ruta === "/api/resultado") {
    return responder(res, 200, {
      puntaje: r.puntaje, nivel: r.nivel, pendientes: r.brechas.length,
      primera: r.brechas[0] ? { area: r.brechas[0].area, accion: r.brechas[0].accion } : null
    });
  }

  if (ruta === "/api/informe") {
    if (excedido(req)) return responder(res, 429, { error: "Demasiados envíos seguidos. Prueba en unos minutos." });
    const nombre = texto(datos.nombre, 100);
    const correo = texto(datos.correo, 254);
    const empresa = texto(datos.empresa, 120);
    if (!nombre) return responder(res, 400, { error: "Escribe tu nombre." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return responder(res, 400, { error: "Revisa el correo: parece incompleto." });
    if (datos.acepta !== true) return responder(res, 400, { error: "Para ver el informe necesitamos tu autorización." });
    let guardado = true;
    try {
      await base.guardar({
        nombre, correo, empresa, puntaje: r.puntaje,
        brechas: r.brechas.map((b) => b.id).join(","), consentimiento: CONSENTIMIENTO
      });
    } catch (e) {
      guardado = false;
      console.error("No se pudo guardar el contacto:", e.code || e.message);
    }
    return responder(res, 200, { guardado, puntaje: r.puntaje, nivel: r.nivel, areas: r.areas, brechas: r.brechas });
  }

  return responder(res, 404, { error: "No encontrado" });
}

const server = http.createServer((req, res) => {
  atender(req, res).catch((e) => {
    console.error(e);
    if (!res.headersSent) responder(res, 500, { error: "Algo falló de nuestro lado. Prueba otra vez." });
  });
});

async function limpiar() {
  try {
    console.log(`Borrado a 12 meses: ${await base.borrarVencidos()} contactos eliminados`);
  } catch (e) {
    console.error("No se pudo ejecutar el borrado a 12 meses:", e.code || e.message);
  }
}

if (require.main === module) {
  server.listen(PORT, "0.0.0.0", () => console.log(`Servidor activo en el puerto ${PORT}`));
  limpiar();
  setInterval(limpiar, 24 * 60 * 60 * 1000).unref();
}

module.exports = server;
