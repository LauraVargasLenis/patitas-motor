# Patitas Motor v1.0

Proyecto didáctico RIWI: motor veterinario de consola en JavaScript y Node.js. Integra historiales clínicos, recepción de urgencias, edición reversible y catálogo de servicios recursivo. No usa bases de datos ni dependencias externas; los datos son de demostración y viven en memoria.

## Inicio rápido

Instala Node.js (probado con v24.24.0), abre una terminal y ejecuta:

```bash
git clone https://github.com/LauraVargasLenis/patitas-motor.git
cd patitas-motor
node demo.js
node pruebas/todo.js
```

La demostración tiene cinco secciones: catálogo, recepción, corrección, historiales y búsqueda/paquetes. Las pruebas informan OK o FALLA y salen con código 1 si alguna falla.

## Organización

```text
demo.js
src/
  estructuras/  Nodo, ListaEnlazada, Cola, Pila
  dominio/      RegistroClinico, Recepcion, Editor, catalogo
  reporte.js    Historiales de ejemplo
  simulacion.js Recepción del sábado
pruebas/         Casos unitarios e integración; todo.js
bitacora.md     Diseño, trazas, resultados y decisiones
```

La cola atiende en orden de llegada dentro de cada prioridad, sin interrumpir consultas. El editor guarda acciones en dos pilas y descarta rehacer cuando hay una acción nueva. El catálogo permite recorrer cualquier profundidad razonable, buscar servicios, obtener rutas y calcular paquetes con un descuento único del 10 %.

Otros comandos: `node src/reporte.js`, `node src/simulacion.js`, `node src/dominio/catalogo.js`, `node pruebas/recursion.js`.

## Complejidad de las estructuras y operaciones

n = nodos de una lista; a = acciones guardadas; c = categorías; s = servicios; h = profundidad; k = resultados. Memoria auxiliar excluye los datos almacenados y, salvo indicación, la salida.

| Estructura | Operación | Tiempo | Memoria auxiliar |
|---|---|---|---|
| Nodo | Crear, leer y enlazar | O(1) | O(1) |
| ListaEnlazada | Agregar inicio/final, vacía, tamaño con contador | O(1) | O(1) |
| ListaEnlazada | Buscar, eliminar, insertar después, recorrer, sumar | O(n) peor caso | O(1) |
| ListaEnlazada | aArreglo / impresión inversa iterativa | O(n) | O(n) |
| ListaEnlazada | Tamaño, costo, búsqueda e inversión recursivos | O(n) peor caso | O(n) |
| Cola (FIFO) | Encolar, desencolar, frente, vacía, tamaño | O(1) | O(1) |
| Pila (LIFO) | Apilar, desapilar, tope, vacía, tamaño | O(1) | O(1) |
| RegistroClinico (Map) | Obtener, registrar | O(1) promedio | O(1) por atención |
| Recepcion (dos colas) | Registrar y llamar | O(1) | O(1) |
| Editor (dos pilas) | Agregar/rehacer agregado | O(1) promedio | O(1) por acción; O(a) historial |
| Editor | Eliminar, revertir agregado/eliminación, rehacer eliminación | O(n) peor caso | O(1) |
| Catálogo | Contar y profundidad | O(c) | O(h) |
| Catálogo | Listar, buscar, sumar paquete | O(c+s) visitas; listar añade longitud de salida | O(h) |
| Catálogo | Ruta (copiando prefijos) | O(c+s+h²) peor caso | O(h) pila/ruta |
| Catálogo | Rango | O(c+s) | O(h+k) incluyendo resultados |

Para historiales extensos se prefieren métodos iterativos: 100.000 llamadas recursivas pueden desbordar la pila; la prueba lo registra sin detener las demás. Los precios de catálogo provienen del enunciado, no son tarifas clínicas reales; la recepción simulada usa costo cero porque no se aportaron costos.

## Versiones

- v0.1: historial clínico con lista enlazada.
- v0.2: recepción, prioridad de urgencias y editor de acciones.
- v1.0: catálogo recursivo, comparación iterativa y demo integrada.
