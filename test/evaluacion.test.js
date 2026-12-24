const test = require("node:test");
const assert = require("node:assert");
const preguntas = require("../preguntas");
const { evaluar } = require("../evaluacion");
const todas = (v) => Object.fromEntries(preguntas.map((p) => [p.id, v]));

test("todo sí da 100 y ninguna brecha", () => {
  const r = evaluar(todas("si"));
  assert.equal(r.puntaje, 100);
  assert.equal(r.brechas.length, 0);
});
test("todo no da 0 y parte por consentimiento", () => {
  const r = evaluar(todas("no"));
  assert.equal(r.puntaje, 0);
  assert.equal(r.brechas.length, preguntas.length);
  assert.equal(r.brechas[0].id, "consentimiento");
});
test("no aplica queda fuera del cálculo", () => {
  const r = evaluar({ ...todas("si"), sensibles: "na", menores: "na" });
  assert.equal(r.puntaje, 100);
});
test("rechaza respuestas incompletas o inválidas", () => {
  assert.equal(evaluar({}), null);
  assert.equal(evaluar({ ...todas("si"), politica: "na" }), null);
  assert.equal(evaluar({ ...todas("si"), politica: "toString" }), null);
});
