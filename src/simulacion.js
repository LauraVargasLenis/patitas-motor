const Recepcion = require('./dominio/Recepcion');
const Editor = require('./dominio/Editor');
const llegadas = [[480,'Toby','General','Control de vacunas'],[485,'Max','General','Revisión de piel'],[490,'Luna','Urgencia','Intoxicación'],[500,'Simón','General','Corte de uñas'],[505,'Kira','Urgencia','Herida en pata'],[520,'Nala','General','Desparasitación'],[540,'Rocky','Urgencia','Dificultad para respirar']].map(([hora,mascota,tipo,motivo]) => ({hora,mascota,tipo,motivo}));
function simular(datos = llegadas, alAtender = () => {}) {
    const recepcion = new Recepcion();
    const reporte = [];
    let i = 0, reloj = 480;
    while (i < datos.length || !recepcion.urgencias.estaVacia() || !recepcion.generales.estaVacia()) {
        if (recepcion.urgencias.estaVacia() && recepcion.generales.estaVacia() && i < datos.length) reloj = Math.max(reloj, datos[i].hora);
        while (i < datos.length && datos[i].hora <= reloj) recepcion.registrarLlegada(datos[i++]);
        const turno = recepcion.llamarSiguiente();
        if (turno) { reporte.push({...turno, inicio: reloj, espera: reloj - turno.hora}); reloj += 20; alAtender(turno); }
    }
    return reporte;
}
function promedio(reporte,tipo) { const grupo = reporte.filter(t => t.tipo === tipo); return grupo.length ? grupo.reduce((s,t)=>s+t.espera,0)/grupo.length : 0; }
function simularManana(datos = llegadas, editor = new Editor(), mostrar = console.log) {
    let corregido = false;
    const reporte = simular(datos, turno => {
        const atencion = { fecha: "sábado", motivo: turno.motivo, veterinario: "Sin asignar", costo: 0 };
        // La agenda no proporciona costos ni veterinarios: se usan valores de demostración.
        if (!corregido) {
            const equivocada = turno.mascota === "Max" ? "Toby" : "Max";
            editor.agregar(equivocada, atencion);
            mostrar("Error: atención registrada en " + equivocada);
            editor.deshacer();
            mostrar("Deshacer: registro incorrecto retirado");
            corregido = true;
        }
        editor.agregar(turno.mascota, atencion);
    });
    return { reporte, editor };
}
function hora(minutos) {
    return String(Math.floor(minutos / 60)).padStart(2, "0") + ":" + String(minutos % 60).padStart(2, "0");
}
function mostrarManana(resultado) {
    console.table(resultado.reporte.map(t => ({ mascota: t.mascota, tipo: t.tipo, llegada: hora(t.hora), inicio: hora(t.inicio), espera: t.espera })));
    console.log("Promedio urgencias:", promedio(resultado.reporte, "Urgencia"));
    console.log("Promedio generales:", promedio(resultado.reporte, "General"));
    for (const [mascota, lista] of resultado.editor.registro.historiales)
        console.log(mascota, lista.aArreglo());
}
if (require.main === module) {
    mostrarManana(simularManana());
    new Recepcion().llamarSiguiente();
}
module.exports = {simular, promedio, simularManana, mostrarManana, llegadas, hora};
