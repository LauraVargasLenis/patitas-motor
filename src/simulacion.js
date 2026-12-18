const Recepcion = require('./Recepcion');
const llegadas = [[480,'Toby','General','Control de vacunas'],[485,'Max','General','Revisión de piel'],[490,'Luna','Urgencia','Intoxicación'],[500,'Simón','General','Corte de uñas'],[505,'Kira','Urgencia','Herida en pata'],[520,'Nala','General','Desparasitación'],[540,'Rocky','Urgencia','Dificultad para respirar']].map(([hora,mascota,tipo,motivo]) => ({hora,mascota,tipo,motivo}));
function simular(datos = llegadas) {
    const recepcion = new Recepcion();
    const reporte = [];
    let i = 0, reloj = 480;
    while (i < datos.length || !recepcion.urgencias.estaVacia() || !recepcion.generales.estaVacia()) {
        if (recepcion.urgencias.estaVacia() && recepcion.generales.estaVacia() && i < datos.length) reloj = Math.max(reloj, datos[i].hora);
        while (i < datos.length && datos[i].hora <= reloj) recepcion.registrarLlegada(datos[i++]);
        const turno = recepcion.llamarSiguiente();
        if (turno) { reporte.push({...turno, inicio: reloj, espera: reloj - turno.hora}); reloj += 20; }
    }
    return reporte;
}
function promedio(reporte,tipo) { const grupo = reporte.filter(t => t.tipo === tipo); return grupo.length ? grupo.reduce((s,t)=>s+t.espera,0)/grupo.length : 0; }
if (require.main === module) { const reporte = simular(); console.table(reporte); console.log('Promedio urgencias:', promedio(reporte,'Urgencia')); console.log('Promedio generales:', promedio(reporte,'General')); }
module.exports = {simular,promedio};
