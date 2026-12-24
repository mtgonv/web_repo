const preguntas = require("./preguntas");

const VALOR = { si: 2, parte: 1, no: 0, nose: 0 };

// Devuelve null si falta una respuesta o alguna no es válida.
function evaluar(respuestas) {
  if (!respuestas || typeof respuestas !== "object") return null;
  let obtenido = 0;
  let maximo = 0;
  const areas = [];
  for (const p of preguntas) {
    const r = Object.hasOwn(respuestas, p.id) ? respuestas[p.id] : undefined;
    if (r === "na" && p.noAplica) {
      areas.push({ id: p.id, area: p.area, estado: "No aplica" });
      continue;
    }
    if (typeof r !== "string" || !Object.hasOwn(VALOR, r)) return null;
    obtenido += VALOR[r] * p.peso;
    maximo += 2 * p.peso;
    areas.push({
      id: p.id, area: p.area, articulo: p.articulo, peso: p.peso, accion: p.accion,
      estado: r === "si" ? "En orden" : r === "parte" ? "En parte" : "Pendiente"
    });
  }
  const puntaje = Math.round((obtenido / maximo) * 100);
  const brechas = areas
    .filter((a) => a.estado === "Pendiente" || a.estado === "En parte")
    .sort((a, b) => urgencia(b) - urgencia(a));
  const nivel =
    brechas.length === 0 ? "Base ordenada" : puntaje >= 75 ? "Quedan ajustes" : puntaje >= 40 ? "Avance parcial" : "Casi todo por hacer";
  return { puntaje, nivel, areas, brechas };
}

function urgencia(a) {
  return a.peso * (a.estado === "Pendiente" ? 2 : 1);
}

module.exports = { evaluar };
