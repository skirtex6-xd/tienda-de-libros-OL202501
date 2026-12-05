# Guía para exponer

1. Objetivo: tienda con listado desde un servicio, tarjetas y carrito.
2. Estructura: `models`, `services`, `components`.
3. Flujo: `LibroService` lee `libros.json`; `ListaLibros` envía cada libro a `TarjetaLibro` con **input**; la tarjeta avisa con **output**; `CarritoService` guarda y el encabezado muestra la cantidad.
4. Presupuesto, cronograma y riesgos (documentos 01 a 03).
5. Demostración en vivo.

## Preguntas probables

- ¿Qué es un servicio? Una clase que concentra lógica o datos y se comparte por inyección de dependencias.
- ¿Para qué sirven input y output? Para pasar datos del padre al hijo y eventos del hijo al padre.
- ¿Qué es un signal? Un valor que avisa a la vista cuando cambia.
- ¿Por qué `computed`? Recalcula la cantidad y el total automáticamente.
