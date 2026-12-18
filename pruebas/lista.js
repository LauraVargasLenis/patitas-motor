const Lista = require("../src/estructuras/ListaEnlazada");
const assert = require("node:assert/strict");
for (const metodo of ["agregarAlInicio", "agregarAlFinal"]) {
    const lista = new Lista();
    const esperado = [];
    for (const dato of ["A", "B", "C"]) {
        lista[metodo](dato);
        if (metodo === "agregarAlInicio") esperado.unshift(dato);
        else esperado.push(dato);
        assert.deepEqual(lista.aArreglo(), esperado);
        assert.equal(lista.cabeza.dato, esperado[0]);
        assert.equal(lista.cola.dato, esperado[esperado.length - 1]);
        assert.equal(lista.cola.siguiente, null);
        assert.equal(lista.obtenerTamanio(), esperado.length);
        if (esperado.length === 1) assert.equal(lista.cabeza, lista.cola);
    }
}
console.log("OK: seis casos de inserción");
