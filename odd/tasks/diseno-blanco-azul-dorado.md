# Landing · Diseño blanco, azul y dorado

## Objetivo
"aplica el mismo diseño blanco, azul y dorado a la landing" (2026-12-09), con el mismo sistema que agenda.esteticagirardi.com.

## Auditoría (antes)
- Fondo azul pálido (#f4f7fc / #e8f0fb), degradados celestes animados en el hero y en el cierre.
- Eyebrows (etiquetas en mayúsculas) sobre cada título de sección, en el hero y en cada tratamiento.
- Tratamientos, pasos y ciudades metidos en tarjetas blancas con sombra.
- Sin dorado en ninguna parte.

## Especificación
- U1: papel blanco, tinta azul #13254a, acciones azul #1f4590, dorado #a5803e / #d8c49b definido, sin celeste; theme-color blanco.
- U2: sin eyebrows (la regla del usuario y del craft floor).
- U3: tratamientos, pasos y ciudades como renglones con filete fino, sin caja.
- U4: el dorado solo en adornos: filete con rombo bajo los títulos, marco de la foto del hero, aros (botones, números de los pasos), pin, checks y rombos de la franja de ciudades; nunca como color de texto.

## Tareas
- [x] L1: tokens + base + componentes (UI: impeccable, craft-floor).

## Verificación
RED observado: 4/4 fallan con `npm test`. GREEN: 4/4 pasan y `vite build` compila. Capturas de página completa a 390 y 1440 px, antes y después.
