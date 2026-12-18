const Nodo = require("../src/estructuras/Nodo");
const assert = require("node:assert/strict");
const cabeza = new Nodo({fecha:"02/02", motivo:"Vacunación anual", veterinario:"Dra. Ríos", costo:85000});
cabeza.siguiente = new Nodo({fecha:"15/03", motivo:"Control de peso", veterinario:"Dr. Gómez", costo:40000});
cabeza.siguiente.siguiente = new Nodo({fecha:"20/05", motivo:"Limpieza dental", veterinario:"Dra. Ríos", costo:150000});
let actual = cabeza;
while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}
let total = 0;
actual = cabeza;
while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}
console.log("Costo total:", total);
assert.equal(total, 275000);
