const $ = (id) => document.getElementById(id);
const secciones = ["inicio", "cuestionario", "resultado", "informe"];
const respuestas = {};
let preguntas = [];
let actual = 0;

function mostrar(id) {
  for (const s of secciones) $(s).hidden = s !== id;
  $("fallo").textContent = "";
  scrollTo(0, 0);
  $(id).querySelector("h1, h2").focus({ preventScroll: true });
}

async function pedir(ruta, cuerpo) {
  let res, datos;
  try {
    res = await fetch(ruta, cuerpo && { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
    datos = await res.json();
  } catch {
    throw new Error("No pudimos conectar. Revisa tu conexión y prueba otra vez.");
  }
  if (!res.ok) throw new Error(datos.error || "Algo falló. Prueba otra vez.");
  return datos;
}

function crear(etiqueta, texto, clase) {
  const e = document.createElement(etiqueta);
  if (texto) e.textContent = texto;
  if (clase) e.className = clase;
  return e;
}

function pintarPregunta() {
  const p = preguntas[actual];
  $("paso").textContent = `Pregunta ${actual + 1} de ${preguntas.length}`;
  $("avance").max = preguntas.length;
  $("avance").value = actual + 1;
  $("pregunta").textContent = p.pregunta;
  $("ayuda").textContent = p.ayuda;
  const opciones = [["si", "Sí"], ["parte", "En parte"], ["no", "No"], ["nose", "No lo sé"]];
  if (p.noAplica) opciones.push(["na", p.noAplica]);
  $("opciones").replaceChildren(...opciones.map(([valor, texto]) => {
    const b = crear("button", texto);
    b.type = "button";
    b.setAttribute("aria-pressed", respuestas[p.id] === valor);
    b.onclick = () => responder(p.id, valor);
    return b;
  }));
  mostrar("cuestionario");
}

async function responder(id, valor) {
  respuestas[id] = valor;
  if (actual < preguntas.length - 1) {
    actual++;
    return pintarPregunta();
  }
  try {
    const r = await pedir("/api/resultado", { respuestas });
    $("nivel").textContent = r.nivel;
    $("puntaje").textContent = r.puntaje;
    $("resumen").textContent = r.pendientes === 0
      ? "Según tus respuestas, no quedan áreas pendientes. Conviene comprobarlo con los documentos a la vista."
      : r.pendientes === 1 ? "Hay un área por resolver." : `Hay ${r.pendientes} áreas por resolver.`;
    $("primera").hidden = !r.primera;
    if (r.primera) {
      $("primera-area").textContent = r.primera.area;
      $("primera-accion").textContent = r.primera.accion;
    }
    mostrar("resultado");
  } catch (e) {
    $("fallo").textContent = e.message;
  }
}

function pintarInforme(r) {
  $("informe-titulo").textContent = `${r.nivel}: ${r.puntaje} de 100`;
  $("aviso-guardado").hidden = r.guardado;
  $("bloque-brechas").hidden = r.brechas.length === 0;
  $("brechas").replaceChildren(...r.brechas.map((b) => {
    const li = crear("li");
    li.append(crear("strong", b.area), crear("span", b.accion));
    if (b.articulo) li.append(crear("br"), crear("small", b.articulo));
    return li;
  }));
  $("areas").replaceChildren(...r.areas.map((a) => {
    const li = crear("li");
    li.append(crear("span", a.area), crear("span", a.estado, "estado " + a.estado.toLowerCase().replace(" ", "-")));
    return li;
  }));
  mostrar("informe");
}

$("comenzar").onclick = async () => {
  try {
    if (!preguntas.length) {
      const d = await pedir("/api/preguntas");
      preguntas = d.preguntas;
      $("texto-consentimiento").textContent = d.consentimiento;
    }
    actual = 0;
    pintarPregunta();
  } catch (e) {
    $("fallo").textContent = e.message;
  }
};

$("volver").onclick = () => {
  if (actual === 0) return mostrar("inicio");
  actual--;
  pintarPregunta();
};

$("imprimir").onclick = () => print();

$("formulario").onsubmit = async (ev) => {
  ev.preventDefault();
  const boton = ev.target.querySelector("[type=submit]");
  $("error").textContent = "";
  boton.disabled = true;
  try {
    pintarInforme(await pedir("/api/informe", {
      respuestas, nombre: $("nombre").value, correo: $("correo").value, empresa: $("empresa").value, acepta: $("acepta").checked
    }));
  } catch (e) {
    $("error").textContent = e.message;
  } finally {
    boton.disabled = false;
  }
};
