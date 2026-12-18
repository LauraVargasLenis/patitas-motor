const RegistroClinico = require("./dominio/RegistroClinico");
function cargarRegistro() {
    const registro = new RegistroClinico();
    const datos = [
        ["Lola","02/02","Vacunación anual","Dra. Ríos",85000],
        ["Lola","15/03","Control de peso","Dr. Gómez",40000],
        ["Lola","20/05","Limpieza dental","Dra. Ríos",150000],
        ["Toby","10/01","Consulta por cojera","Dr. Gómez",60000],
        ["Toby","12/01","Radiografía de pata","Dr. Gómez",120000],
        ["Toby","05/04","Vacunación anual","Dra. Ríos",85000],
        ["Mía","18/02","Esterilización","Dra. Ríos",280000],
        ["Mía","25/02","Control posquirúrgico","Dra. Ríos",0]
    ];
    for (const [mascota,fecha,motivo,veterinario,costo] of datos) registro.registrarAtencion(mascota,{fecha,motivo,veterinario,costo});
    return registro;
}
function ultimaVacuna(lista) {
    let ultima = null;
    lista.recorrer(a => { if (a.motivo.toLowerCase().includes("vacunación")) ultima = a; });
    return lista.buscar(a => a === ultima);
}
function mostrarReporte(registro) {
    for (const [mascota,lista] of registro.historiales) {
        console.log("\n" + mascota);
        let total = 0;
        lista.recorrer(a => { console.log(a); total += a.costo; });
        const vacuna = ultimaVacuna(lista);
        console.log("Atenciones:",lista.obtenerTamanio(),"Total:",total,"Última vacunación:",vacuna ? vacuna.fecha : "sin registro");
    }
}
if (require.main === module) mostrarReporte(cargarRegistro());
module.exports = {cargarRegistro, mostrarReporte, ultimaVacuna};
