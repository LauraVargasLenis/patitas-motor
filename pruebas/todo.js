const assert = require("node:assert/strict");
const {spawnSync} = require("node:child_process");
const path = require("node:path");
const Nodo = require("../src/estructuras/Nodo");
const Lista = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const Registro = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const c = require("../src/dominio/catalogo");
let fallas = 0;
function prueba(nombre, fn) {
    try { fn(); console.log("OK:",nombre); }
    catch (error) { fallas++; console.error("FALLA:",nombre,error.message); }
}
prueba("Nodo normal y enlace nulo", () => {
    const a = new Nodo("A"); assert.equal(a.siguiente,null);
    a.siguiente = new Nodo("B"); assert.equal(a.siguiente.dato,"B");
});
prueba("Lista normal y vacía", () => {
    const l = new Lista(); assert.equal(l.eliminar(()=>true),null);
    l.agregarAlFinal("A"); l.agregarAlInicio("B");
    assert.deepEqual(l.aArreglo(),["B","A"]);
    assert.equal(l.tamanioRecursivo(),2); l.eliminar(x=>x==="A"); l.eliminar(x=>x==="B");
    assert.equal(l.cola,null); assert.equal(l.cabeza,null);
});
prueba("Cola normal y vacía", () => {
    const q = new Cola(); assert.equal(q.desencolar(),null);
    q.encolar(1); q.encolar(2); assert.equal(q.desencolar(),1);
    assert.equal(q.desencolar(),2); assert.equal(q.final,null);
});
prueba("Pila normal y vacía", () => {
    const p = new Pila(); assert.equal(p.desapilar(),null);
    p.apilar(1); p.apilar(2); assert.equal(p.desapilar(),2);
    assert.equal(p.desapilar(),1); assert.equal(p.verTope(),null);
});
prueba("Registro normal y mascota inexistente", () => {
    const r = new Registro(); assert.equal(r.obtenerHistorial("X"),null);
    r.registrarAtencion("Lola",{costo:100});
    assert.equal(r.obtenerHistorial("Lola").costoTotal(),100);
});
prueba("Recepción prioritaria y vacía", () => {
    const r = new Recepcion(); assert.equal(r.llamarSiguiente(),null);
    r.registrarLlegada({tipo:"General",mascota:"A"});
    r.registrarLlegada({tipo:"Urgencia",mascota:"B"});
    assert.equal(r.llamarSiguiente().mascota,"B");
    assert.equal(r.llamarSiguiente().mascota,"A");
});
prueba("Editor normal y pilas vacías", () => {
    const e = new Editor(); assert.equal(e.deshacer(),false);
    e.agregar("Lola",{costo:5}); e.deshacer(); e.rehacer();
    assert.equal(e.registro.obtenerHistorial("Lola").costoTotal(),5);
    e.deshacer(); e.agregar("Mía",{costo:10}); assert.equal(e.rehacer(),false);
});
prueba("Catálogo normal y servicio ausente", () => {
    assert.equal(c.contarServicios(c.catalogo),9);
    assert.equal(c.buscarServicio(c.catalogo,"Peluquería"),null);
    assert.equal(c.precioPaquete(c.catalogo.subcategorias[1]),702000);
});
for (const archivo of ["nodos","lista","correcciones","registro","cola","recepcion","editor","integracion","catalogo","paquetes","recursion"]) {
    prueba("Regresión " + archivo, () => {
        const resultado = spawnSync(process.execPath,[path.join(__dirname,archivo+".js")],{encoding:"utf8"});
        assert.equal(resultado.status,0,resultado.stderr || resultado.stdout);
    });
}
prueba("Demo final", () => {
    const resultado = spawnSync(process.execPath,[path.join(__dirname,"..","demo.js")],{encoding:"utf8"});
    assert.equal(resultado.status,0,resultado.stderr);
    for (const seccion of ["1. CATÁLOGO","2. SIMULACIÓN","3. CORRECCIÓN","4. HISTORIALES","5. BÚSQUEDA"])
        assert.ok(resultado.stdout.includes(seccion));
});
console.log(fallas === 0 ? "OK: todas las pruebas (20 grupos)" : "FALLA: " + fallas + " grupos");
process.exitCode = fallas ? 1 : 0;
