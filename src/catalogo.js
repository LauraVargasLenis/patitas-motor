const catalogo = {
    nombre: "Patitas", servicios: [], subcategorias: [
        { nombre: "Consultas", servicios: [
            { nombre: "Consulta general", precio: 60000 },
            { nombre: "Consulta a domicilio", precio: 90000 }
        ], subcategorias: [
            { nombre: "Especializada", servicios: [
                { nombre: "Dermatología", precio: 110000 },
                { nombre: "Cardiología", precio: 130000 }
            ], subcategorias: [] }
        ] },
        { nombre: "Cirugías", servicios: [], subcategorias: [
            { nombre: "Esterilización", servicios: [
                { nombre: "Gata", precio: 280000 },
                { nombre: "Perra", precio: 350000 }
            ], subcategorias: [] },
            { nombre: "Limpieza dental", servicios: [
                { nombre: "Con anestesia", precio: 150000 }
            ], subcategorias: [] }
        ] },
        { nombre: "Vacunas", servicios: [
            { nombre: "Rabia", precio: 45000 },
            { nombre: "Triple felina", precio: 85000 }
        ], subcategorias: [] }
    ]
};
function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const hija of categoria.subcategorias) total += contarServicios(hija);
    return total;
}
function listarCatalogo(categoria, nivel = 0, imprimir = console.log) {
    const sangria = "  ".repeat(nivel);
    imprimir(sangria + categoria.nombre);
    for (const servicio of categoria.servicios)
        imprimir(sangria + "  - " + servicio.nombre + ": $" + servicio.precio);
    for (const hija of categoria.subcategorias) listarCatalogo(hija, nivel + 1, imprimir);
}
function profundidad(categoria) {
    let maximo = 0;
    for (const hija of categoria.subcategorias) maximo = Math.max(maximo, profundidad(hija));
    return maximo + 1;
}
function catalogoAmpliado() {
    const copia = JSON.parse(JSON.stringify(catalogo));
    const especializada = copia.subcategorias[0].subcategorias[0];
    especializada.subcategorias.push({
        nombre: "Oftalmología", servicios: [{nombre: "Consulta ocular", precio: 100000}], subcategorias: []
    });
    return copia;
}
if (require.main === module) {
    for (const c of [catalogo, catalogoAmpliado()]) {
        listarCatalogo(c);
        console.log("Servicios:", contarServicios(c), "Niveles:", profundidad(c));
    }
}
module.exports = {catalogo, contarServicios, listarCatalogo, profundidad, catalogoAmpliado};
