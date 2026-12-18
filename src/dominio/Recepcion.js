const Cola = require('../estructuras/Cola');
class Recepcion {
    constructor() { this.urgencias = new Cola(); this.generales = new Cola(); }
    registrarLlegada(turno) { (turno.tipo === 'Urgencia' ? this.urgencias : this.generales).encolar(turno); }
    llamarSiguiente() {
        if (this.urgencias.estaVacia() && this.generales.estaVacia()) {
            console.log("Sala de espera vacía.");
            return null;
        }
        return this.urgencias.estaVacia() ? this.generales.desencolar() : this.urgencias.desencolar();
    }
}
module.exports = Recepcion;
