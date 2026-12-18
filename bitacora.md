# Bitácora Patitas

## MiniReto 1

Diseño: cabeza → Vacunación → Control → Limpieza → null. Si cabeza.siguiente = null, el recorrido termina tras Vacunación; los demás nodos dejan de ser alcanzables desde cabeza. Recorrer cuesta O(n), espacio auxiliar O(1).

## MiniReto 2

Diseño (C=cabeza, F=cola): vacío C=F=null → C=F=A; un nodo al final A→B (F=B); un nodo al inicio B→A (C=B); varios al final A→B→C (F=C); varios al inicio C→A→B (C=C). Ambas inserciones, estaVacia y obtenerTamanio O(1); recorrer y aArreglo O(n), este último usa O(n) memoria.

## MiniReto 3

Eliminar cabeza: A→B→C pasa a B→C; intermedio: A→B→C pasa a A→C; cola: A→B→C pasa a A→B→null. Si solo existe A, cabeza y cola quedan null. Buscar, insertar después y eliminar O(n) tiempo y O(1) espacio; eliminar cola requiere encontrar el anterior porque no hay enlace hacia atrás.

## MiniReto 4 — Patitas v0.1

El registro usa Map para localizar una ListaEnlazada por mascota. Cada atención nueva se agrega a la cola de su historial. Para obtener la última vacunación se recorre el historial y se busca por referencia con buscar, sin acceder por índices; esto funciona también si hay más de una vacuna.

```text
RegistroClinico (Map)
  Lola → 02/02 → 15/03 → 20/05 → null
  Toby → 10/01 → 12/01 → 05/04 → null
  Mía  → 18/02 → 25/02 → null
```

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atención k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n) |

Resultados esperados: Lola $275.000 (3), Toby $265.000 (3), Mía $280.000 (2). El reporte recorre cada historial; la búsqueda de vacunación también es O(n). Se agregaron aserciones de costos, cantidades, vacunas múltiples y mascota inexistente.

## MiniReto 5 — La sala de espera

Diseño FIFO: el primero en llegar es el primero en salir.

```text
Vacía: frente = final = null
Encolar Lola: frente → Lola ← final
Encolar Toby: frente → Lola → Toby ← final
Encolar Mía: frente → Lola → Toby → Mía ← final
Desencolar Lola: frente → Toby → Mía ← final
Al retirar todos: frente = final = null
```

| Operación | Cola con nodos | Arreglo |
|---|---|---|
| Encolar | O(1) | push O(1) amortizado |
| Desencolar | O(1) | shift O(n) |
| Ver frente | O(1) | O(1) |
| Está vacía | O(1) | O(1) |
| Tamaño | O(1) | O(1) |

La cola cambia referencias sin desplazar datos. El arreglo puede desplazar sus elementos al retirar el primero. La prueba imprime el orden de cinco turnos y mide ambos métodos con 100.000 inserciones y extracciones mediante console.time. Los tiempos dependen del entorno; no se registran cifras sin ejecutar la prueba.

