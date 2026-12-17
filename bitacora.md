# Bitácora Patitas

## MiniReto 1

Diseño: cabeza → Vacunación → Control → Limpieza → null. Si cabeza.siguiente = null, el recorrido termina tras Vacunación; los demás nodos dejan de ser alcanzables desde cabeza. Recorrer cuesta O(n), espacio auxiliar O(1).

## MiniReto 2

Diseño (C=cabeza, F=cola): vacío C=F=null → C=F=A; un nodo al final A→B (F=B); un nodo al inicio B→A (C=B); varios al final A→B→C (F=C); varios al inicio C→A→B (C=C). Ambas inserciones, estaVacia y obtenerTamanio O(1); recorrer y aArreglo O(n), este último usa O(n) memoria.

