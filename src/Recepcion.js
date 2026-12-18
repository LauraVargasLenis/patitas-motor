const Cola = require('./Cola');
class Recepcion {
    constructor() { this.urgencias = new Cola(); this.generales = new Cola(); }
    registrarLlegada(turno) { (turno.tipo === 'Urgencia' ? this.urgencias : this.generales).encolar(turno); }
    llamarSiguiente() { return this.urgencias.estaVacia() ? this.generales.desencolar() : this.urgencias.desencolar(); }
}
module.exports = Recepcion;
