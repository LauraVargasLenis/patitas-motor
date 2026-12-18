const assert = require("node:assert/strict");
const {cargarRegistro, ultimaVacuna} = require("../src/reporte");
const registro = cargarRegistro();
for (const [nombre, total, cantidad, fecha] of [["Lola",275000,3,"02/02"],["Toby",265000,3,"05/04"],["Mía",280000,2,null]]) {
    const lista = registro.obtenerHistorial(nombre);
    let suma = 0;
    lista.recorrer(a => suma += a.costo);
    assert.equal(suma,total);
    assert.equal(lista.obtenerTamanio(),cantidad);
    assert.equal(ultimaVacuna(lista)?.fecha ?? null,fecha);
}
registro.registrarAtencion("Lola",{fecha:"21/05",motivo:"Vacunación anual",costo:1});
assert.equal(ultimaVacuna(registro.obtenerHistorial("Lola")).fecha,"21/05");
assert.equal(registro.obtenerHistorial("No existe"),null);
console.log("OK: historiales, costos y última vacunación");
