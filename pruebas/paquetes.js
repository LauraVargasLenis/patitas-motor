const assert = require("node:assert/strict");
const {catalogo, catalogoAmpliado, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango} = require("../src/dominio/catalogo");
assert.equal(buscarServicio(catalogo, "Consulta general").precio, 60000);
assert.equal(buscarServicio(catalogo, "Gata").precio, 280000);
assert.equal(buscarServicio(catalogo, "Peluquería"), null);
assert.deepEqual(rutaDeServicio(catalogo, "Consulta general"), ["Patitas","Consultas","Consulta general"]);
assert.deepEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas","Cirugías","Esterilización","Gata"]);
assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
assert.equal(buscarServicio(catalogoAmpliado(), "Consulta ocular").precio, 100000);
assert.equal(precioPaquete(catalogo.subcategorias[1]), 702000);
assert.equal(precioPaquete(catalogo.subcategorias[1].subcategorias[0]), 567000);
assert.deepEqual(serviciosEnRango(catalogo, 80000, 150000).map(s => s.nombre),
  ["Consulta a domicilio","Dermatología","Cardiología","Con anestesia","Triple felina"]);
assert.deepEqual(serviciosEnRango(catalogo, 280000, 280000).map(s=>s.nombre), ["Gata"]);
assert.deepEqual(serviciosEnRango(catalogo, 0, 1), []);
const vacia = {nombre:"Vacía", servicios:[], subcategorias:[]};
assert.equal(precioPaquete(vacia), 0);
assert.equal(buscarServicio(vacia,"X"), null);
assert.equal(rutaDeServicio(vacia,"X"), null);
assert.deepEqual(serviciosEnRango(vacia,0,100000), []);
// La rama siguiente no debe visitarse: si se lee, la prueba falla.
const corte = {nombre:"Raíz", servicios:[{nombre:"X",precio:1}], subcategorias:[
    {get servicios(){ throw new Error("Recorrido innecesario"); }, subcategorias:[]}
]};
assert.equal(buscarServicio(corte,"X").precio,1);
assert.deepEqual(rutaDeServicio(corte,"X"), ["Raíz","X"]);
console.log("OK: rutas, paquetes, rangos, retorno temprano y casos borde");
