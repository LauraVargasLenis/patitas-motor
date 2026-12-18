const assert = require("node:assert/strict");
const Pila = require("../src/estructuras/Pila");
const Editor = require("../src/dominio/Editor");
const pila = new Pila();
assert.equal(pila.desapilar(), null);
assert.equal(pila.verTope(), null);
pila.apilar("A"); pila.apilar("B");
assert.equal(pila.tamanio(), 2);
assert.equal(pila.verTope(), "B");
assert.equal(pila.desapilar(), "B");
assert.equal(pila.desapilar(), "A");
assert.equal(pila.estaVacia(), true);
const editor = new Editor();
const mascota = "Lola";
const pilas = p => {
    const datos = [];
    for (let n = p.tope; n; n = n.siguiente)
        datos.push(n.dato.tipo[0] + n.dato.atencion);
    return datos;
};
function verificar(historial, deshacer, rehacer) {
    assert.deepEqual(editor.registro.obtenerHistorial(mascota)?.aArreglo() || [], historial);
    assert.deepEqual(pilas(editor.pilaDeshacer), deshacer);
    assert.deepEqual(pilas(editor.pilaRehacer), rehacer);
}
assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), false);
editor.agregar(mascota, "A"); verificar(["A"], ["aA"], []);
editor.agregar(mascota, "B"); verificar(["A","B"], ["aB","aA"], []);
editor.eliminar(mascota, x => x === "A"); verificar(["B"], ["eA","aB","aA"], []);
editor.deshacer(); verificar(["A","B"], ["aB","aA"], ["eA"]);
editor.deshacer(); verificar(["A"], ["aA"], ["aB","eA"]);
editor.rehacer(); verificar(["A","B"], ["aB","aA"], ["eA"]);
editor.agregar(mascota, "C"); verificar(["A","B","C"], ["aC","aB","aA"], []);
assert.equal(editor.rehacer(), false); verificar(["A","B","C"], ["aC","aB","aA"], []);
assert.equal(editor.eliminar(mascota, x => x === "Z"), false);
editor.eliminar(mascota, x => x === "B");
editor.deshacer(); verificar(["A","B","C"], ["aC","aB","aA"], ["eB"]);
const otro = new Editor();
otro.agregar("Mía", "A"); otro.deshacer();
assert.equal(otro.registro.obtenerHistorial("Mía"), null);
otro.rehacer();
assert.deepEqual(otro.registro.obtenerHistorial("Mía").aArreglo(), ["A"]);
console.log("OK: pila LIFO, secuencia de 8 acciones y casos borde");
