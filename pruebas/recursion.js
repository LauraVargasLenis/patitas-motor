const assert = require("node:assert/strict");
const Lista = require("../src/estructuras/ListaEnlazada");
const {cargarRegistro} = require("../src/reporte");
const registro = cargarRegistro();
for (const nombre of ["Lola","Toby","Mía"]) {
    const lista = registro.obtenerHistorial(nombre);
    assert.equal(lista.tamanioRecursivo(), lista.obtenerTamanio());
    assert.equal(lista.costoTotalRecursivo(), lista.costoTotal());
    for (const dato of lista.aArreglo())
        assert.equal(lista.buscarRecursivo(a => a === dato), lista.buscar(a => a === dato));
    assert.equal(lista.buscarRecursivo(() => false), null);
    const inverso = [], iterativo = [];
    lista.imprimirAlReves(dato => inverso.push(dato));
    lista.imprimirAlRevesIterativo(dato => iterativo.push(dato));
    assert.deepEqual(inverso, iterativo);
    assert.deepEqual(inverso, lista.aArreglo().reverse());
}
const vacia = new Lista();
assert.equal(vacia.tamanioRecursivo(), 0);
assert.equal(vacia.costoTotalRecursivo(), 0);
assert.equal(vacia.buscarRecursivo(() => true), null);
vacia.imprimirAlReves(() => assert.fail("Lista vacía no imprime"));
const grande = new Lista();
for (let i = 0; i < 100000; i++) grande.agregarAlFinal({costo:1});
assert.equal(grande.obtenerTamanio(),100000);
assert.equal(grande.costoTotal(),100000);
try {
    assert.equal(grande.tamanioRecursivo(),100000);
    console.log("La pila del entorno permitió 100000 llamadas.");
} catch (error) {
    if (!(error instanceof RangeError)) throw error;
    console.log("Desbordamiento observado:", error.name + ": " + error.message);
}
console.log("OK: equivalencia iterativa/recursiva, inversión, lista vacía y 100000 nodos");
