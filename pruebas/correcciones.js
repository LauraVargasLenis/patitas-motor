const Lista = require("../src/estructuras/ListaEnlazada");
const assert = require("node:assert/strict");
const l = new Lista();
function verificar(datos) {
    assert.deepEqual(l.aArreglo(), datos);
    assert.equal(l.tamanio, datos.length);
    assert.equal(l.cabeza?.dato ?? null, datos[0] ?? null);
    assert.equal(l.cola?.dato ?? null, datos[datos.length-1] ?? null);
    if (l.cola) assert.equal(l.cola.siguiente, null);
}
assert.equal(l.eliminar(x => x === "A"), null); verificar([]);
l.agregarAlFinal("A"); assert.equal(l.eliminar(x => x === "A"), "A"); verificar([]);
for (const x of ["A","B","C"]) l.agregarAlFinal(x);
l.eliminar(x => x === "A"); verificar(["B","C"]);
l.eliminar(x => x === "C"); verificar(["B"]);
assert.equal(l.eliminar(x => x === "Z"), null); verificar(["B"]);
l.insertarDespuesDe(x => x === "B", "D"); verificar(["B","D"]);
l.insertarDespuesDe(x => x === "B", "C"); verificar(["B","C","D"]);
assert.equal(l.buscar(x => x === "C"), "C");
l.eliminar(x => x === "C"); verificar(["B","D"]);
console.log("OK: correcciones y casos borde");
