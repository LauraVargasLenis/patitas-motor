const Pila = require("../estructuras/Pila");
const RegistroClinico = require("./RegistroClinico");
class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }
    nuevaAccion(accion) {
        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila();
        return true;
    }
    // Se identifica la posición, no el valor: puede haber atenciones iguales.
    eliminarEn(lista, posicion) {
        let i = 0;
        return lista.eliminar(() => i++ === posicion);
    }
    insertarEn(lista, posicion, dato) {
        if (posicion === 0) lista.agregarAlInicio(dato);
        else {
            let i = 0;
            lista.insertarDespuesDe(() => i++ === posicion - 1, dato);
        }
    }
    agregar(mascota, atencion) {
        const lista = this.registro.obtenerHistorial(mascota);
        const posicion = lista ? lista.obtenerTamanio() : 0;
        return this.nuevaAccion({
            tipo: "agregar", mascota, atencion,
            aplicar: () => this.registro.registrarAtencion(mascota, atencion),
            revertir: () => {
                this.eliminarEn(this.registro.obtenerHistorial(mascota), posicion);
                if (!lista) this.registro.historiales.delete(mascota);
            }
        });
    }
    eliminar(mascota, condicion) {
        const lista = this.registro.obtenerHistorial(mascota);
        if (!lista) return false;
        let posicion = 0;
        let actual = lista.cabeza;
        while (actual && !condicion(actual.dato)) {
            actual = actual.siguiente;
            posicion++;
        }
        if (!actual) return false;
        const atencion = actual.dato;
        return this.nuevaAccion({
            tipo: "eliminar", mascota, atencion,
            aplicar: () => this.eliminarEn(this.registro.obtenerHistorial(mascota), posicion),
            revertir: () => this.insertarEn(this.registro.obtenerHistorial(mascota), posicion, atencion)
        });
    }
    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (!accion) return false;
        accion.revertir();
        this.pilaRehacer.apilar(accion);
        return true;
    }
    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (!accion) return false;
        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        return true;
    }
}
module.exports = Editor;
