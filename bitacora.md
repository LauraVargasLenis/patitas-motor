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

## MiniReto 6 — Urgencias primero

Dos colas FIFO independientes. Al quedar libre el consultorio se registran todas las llegadas hasta ese instante, incluidas las simultáneas, y se atiende primero una urgencia. No se interrumpe una consulta en curso. Cada atención dura 20 minutos. Los datos de entrada están ordenados cronológicamente.

```text
Llegada → urgencia? → sí → Cola urgencias ─┐
                   → no → Cola generales ─┴→ Consultorio
                           prioridad: urgencias
```

Traza manual:

| Mascota | Llegada | Inicio | Espera (min) |
|---|---|---|---:|
| Toby | 08:00 | 08:00 | 0 |
| Luna | 08:10 | 08:20 | 10 |
| Kira | 08:25 | 08:40 | 15 |
| Rocky | 09:00 | 09:00 | 0 |
| Max | 08:05 | 09:20 | 75 |
| Simón | 08:20 | 09:40 | 80 |
| Nala | 08:40 | 10:00 | 80 |

Urgencias: (10+15+0)/3 = 8,33 min. Generales: (0+75+80+80)/4 = 58,75 min. El reporte coincide con la traza manual. Registrar y llamar cuestan O(1); la simulación O(n) tiempo y O(n) espacio. Prueba local con Node.js v22.16.0 y copia equivalente de Nodo y Cola: cinco aserciones correctas (orden, esperas, ambos promedios y entrada vacía). Ejecutar node pruebas/recepcion.js y node src/simulacion.js.

## MiniReto 7 — Deshacer y rehacer: la pila

Elegí nodos para que apilar y desapilar sean O(1) incluso sin redimensionar arreglos.
El editor guarda acciones con aplicar y revertir, y la posición original de una eliminación.
Una acción nueva sustituye la pila de rehacer por una vacía. Las acciones inválidas no modifican las pilas.

```text
Acción nueva → Deshacer (tope)    Rehacer = vacía
Deshacer     → revertir          → Rehacer
Rehacer      → aplicar           → Deshacer
```

Traza (tope a la izquierda; + agrega, - elimina):

| Paso | Historial | Deshacer | Rehacer |
|---|---|---|---|
| agregar A | A | +A | vacío |
| agregar B | A B | +B +A | vacío |
| eliminar A | B | -A +B +A | vacío |
| deshacer | A B | +B +A | -A |
| deshacer | A | +A | +B -A |
| rehacer | A B | +B +A | -A |
| agregar C | A B C | +C +B +A | vacío |
| rehacer | A B C | +C +B +A | vacío |

Pila: apilar, desapilar, verTope, estaVacia y tamanio O(1). Editor: agregar O(1) promedio, eliminar y restaurar posición O(n) peor caso. Las pilas ocupan O(a) para a acciones. Se ejecutó node pruebas/editor.js y pasó la secuencia completa, la restauración intermedia y casos vacíos.

## MiniReto 8 — Patitas v0.2

```text
Llegadas → Recepcion (dos colas) → consulta → Editor → RegistroClinico → ListaEnlazada
                                              ↕
                                         dos pilas LIFO
```

La primera consulta se registra inicialmente en Max cuando corresponde a Toby.
Deshacer la retira y una acción nueva la registra en Toby; luego se registran las restantes.
La agenda no informa costos ni profesionales, por lo que los datos simulados usan costo 0 y veterinario sin asignar, no como tarifas reales.
El orden y las esperas son los del MiniReto 6; existen siete historiales de una atención cada uno.

| Estructura | Principio | Uso | Complejidades principales |
|---|---|---|---|
| Nodo | Secuencial | Enlaces | Acceder/enlazar O(1) |
| ListaEnlazada | Secuencial | Historial | Insertar inicio/final O(1); buscar, eliminar, recorrer O(n) |
| Cola | FIFO | Llegadas | Encolar, desencolar, verFrente, tamaño O(1) |
| Pila | LIFO | Deshacer y rehacer | Todas las operaciones O(1) |
| RegistroClinico (Map y listas) | Clave + secuencial | Historial por mascota | Obtener y agregar O(1) promedio |
| Recepcion | FIFO por prioridad | Atención | Registrar y llamar O(1) |
| Editor | LIFO | Correcciones | Agregar O(1) promedio; quitar/restaurar posición O(n) |

Pruebas de integración y recepción ejecutadas correctamente; llamar con ambas colas vacías devuelve null e imprime un aviso.

## MiniReto 9 — Catálogo anidado

Diseño previo a la implementación:
- contarServicios: base: sin subcategorías, cantidad de servicios propios; reducción: cada subcategoría; combinación: sumar sus cantidades.
- listarCatalogo: base: imprimir categoría y servicios propios; reducción: cada hija con nivel + 1; combinación: impresión en preorden, con sangría.
- profundidad: base: hoja de profundidad 1; reducción: calcular la profundidad de cada hija; combinación: 1 + máximo.

Traza de contarServicios(Cirugías):
```text
Cirugías (0)
  Esterilización (2) → retorna 2
  Limpieza dental (1) → retorna 1
retorna 0 + 2 + 1 = 3
```
El catálogo original tiene 9 servicios y 3 niveles, contando la raíz. Con Oftalmología (precio de ejemplo $100.000) tiene 10 servicios y 4 niveles. Se conserva el original para las pruebas del reto 10 y se crea una copia ampliada para demostrar la extensión sin cambios de algoritmo.

Prueba ejecutada: 9/3 y 10/4 (servicios/niveles), categoría vacía y sangría correcta. Las funciones recorren categorías y servicios sin profundidad fija. Contar y profundidad O(c) tiempo, listar O(c+s) visitas (más el texto de salida), todas con O(h) espacio de pila, donde c son categorías, s servicios y h profundidad.

## MiniReto 10 — Rutas y paquetes

La búsqueda DFS revisa servicios propios antes de las hijas y retorna inmediatamente al encontrar el nombre; si no existe vuelve null. La ruta antepone la categoría actual al resultado de la hija. Los rangos incluyen ambos extremos y acumulan resultados.

```text
Patitas → Cirugías → Esterilización → Gata ($280.000)
```

Precio correcto de Cirugías: 280.000 + 350.000 + 150.000 = 780.000; 780.000 × 0,9 = 702.000.
Si se descuenta en cada retorno recursivo, Esterilización devuelve 567.000 y Limpieza dental 135.000; Cirugías vuelve a descontar: (567.000 + 135.000) × 0,9 = 631.800. Se descontarían erróneamente 70.200 adicionales. Por eso sumaPrecios no descuenta y precioPaquete aplica 0,9 una sola vez.

Prueba ejecutada: cinco servicios de 80.000 a 150.000 (domicilio, Dermatología, Cardiología, Con anestesia, Triple felina), precio 702.000, ruta de Gata completa, Peluquería inexistente, categoría vacía y retorno temprano.
Búsqueda, suma y rango: O(c+s) tiempo peor caso, O(h) pila auxiliar, más O(k) resultados de rango. Ruta con copias de prefijos: O(c+s+h²) peor caso, O(h) pila y ruta final O(h).

## MiniReto 11 — El historial, de forma recursiva

Cada llamada reduce el problema al nodo siguiente hasta llegar a null. Para imprimir al revés, la impresión ocurre después de la llamada recursiva: cuando se alcanza null, el último nodo pendiente imprime primero.

```text
visitar(A) → visitar(B) → visitar(C) → visitar(null)
              ← imprime B ← imprime C ← retorna
imprime A   (salida: C, B, A)
```

| Operación | Iterativa tiempo / memoria | Recursiva tiempo / memoria | Versión oficial |
|---|---|---|---|
| Tamaño | O(1) / O(1), contador | O(n) / O(n) | obtenerTamanio, evita recorrer |
| Costo | O(n) / O(1) | O(n) / O(n) | costoTotal, sin riesgo de pila |
| Buscar | O(n) / O(1) peor caso | O(n) / O(n) peor caso | buscar, sin riesgo de pila |
| Imprimir al revés | O(n) / O(n), arreglo | O(n) / O(n), llamadas | imprimirAlRevesIterativo para listas grandes; recursiva para demostrar el concepto |

En Node.js v24.24.0, la lista generada con 100.000 nodos produjo el resultado real `RangeError: Maximum call stack size exceeded` en tamanioRecursivo. Cada llamada conserva información en la pila de ejecución, cuyo límite depende del entorno. El contador devolvió 100.000 y el costo iterativo 100.000. Las versiones iterativa y recursiva coincidieron para Lola, Toby y Mía, incluyendo búsquedas inexistentes, orden inverso y lista vacía.

## MiniReto 12 — Patitas v1.0: lanzamiento

Se reorganizaron los módulos en estructuras y dominio, ajustando las importaciones. La demo de cinco secciones integra catálogo, recepción, editor e historiales. Se conservan los scripts independientes y las pruebas previas. README explica comandos, módulos y complejidades.

| MiniReto | Construcción | Elección de estructura y motivo |
|---|---|---|
| 1 | Recorrido de nodos | Nodo: encadena atenciones |
| 2 | Lista enlazada | Cabeza y cola: insertar en extremos en O(1) |
| 3 | Correcciones | Lista: cambios por referencia y búsqueda secuencial |
| 4 | Registro v0.1 | Map + listas: localizar historial por mascota |
| 5 | Sala de espera | Cola FIFO: respetar llegadas |
| 6 | Urgencias | Dos colas: priorizar sin alterar orden interno |
| 7 | Deshacer/rehacer | Dos pilas LIFO: revertir las acciones más recientes |
| 8 | Recepción completa | Composición de colas, listas y pilas |
| 9 | Catálogo | Árbol de objetos: jerarquías de profundidad variable |
| 10 | Rutas y paquetes | Recursión DFS: rutas y combinación de ramas |
| 11 | Historial recursivo | Pila de llamadas: evidenciar costos; iteración oficial para listas largas |
| 12 | Lanzamiento | Módulos y pruebas: integrar sin duplicar estructuras |

El motor es una simulación académica de consola, no un sistema clínico de producción, y no persiste datos al cerrar.

Pruebas de lanzamiento ejecutadas con Node.js v24.24.0: 20 grupos OK, incluyendo regresión de los 11 scripts anteriores y ejecución de las cinco secciones de demo.
