const assert = require("node:assert/strict");
const {simularManana, llegadas} = require("../src/simulacion");
const Recepcion = require("../src/dominio/Recepcion");
const mensajes = [];
const {reporte, editor} = simularManana(llegadas, undefined, m => mensajes.push(m));
assert.equal(reporte.length, 7);
assert.equal(mensajes.length, 2);
assert.equal(editor.registro.historiales.size, 7);
for (const t of reporte) {
    const lista = editor.registro.obtenerHistorial(t.mascota);
    assert.equal(lista.obtenerTamanio(), 1);
    assert.equal(lista.cabeza.dato.motivo, t.motivo);
}
assert.equal(editor.pilaRehacer.estaVacia(), true);
assert.equal(new Recepcion().llamarSiguiente(), null);
assert.equal(simularManana([], undefined, () => {}).reporte.length, 0);
console.log("OK: integración de 7 turnos, corrección y sala vacía");
