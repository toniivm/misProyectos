# Oposiciones Antonio — Progreso de estudio

Actualizado: 28-12-2026

## Objetivo y prioridad

- **Prioridad principal:** Técnico de Informática del Principado de Asturias, Grupo B, turno libre.
- **Red de seguridad:** Técnico Auxiliar de Informática del Estado (TAI), C1.
- Método: clase breve antes del test, cuestionario interactivo pregunta a pregunta, corrección inmediata, libreta de fallos y repaso espaciado (1/3/7/14/30 días).
- Sin promesas de plaza ni de nota 1: objetivo de entrenamiento, no garantía.

## Fuentes oficiales verificadas

- Asturias Grupo B, BOPA 2026-10112: https://www.asturias.es/bopa/2026/12/11/2026-10112.pdf
  - Turno libre: test de 60 preguntas en 70 minutos (50 específicas + 10 generales), fallo -1/3, 10 de reserva.
  - Después: supuestos prácticos escritos, máximo 3 horas.
  - 12 aciertos netos = suelo para lista de empleo temporal, no es la nota de aprobado/plaza.
  - La normativa del programa se entiende vigente el día de publicación de la resolución que señale el comienzo de las pruebas.
- TAI Estado, BOE-A-2026-24839: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839
  - Ejercicio único: hasta 80 preguntas + supuesto práctico de 20, 120 minutos, fallo -1/3.
- IAAP, exámenes de procesos finalizados: https://iaap.asturias.es/seleccion/examenes
- INAP, página del cuerpo TAI: https://www.inap.es/es/seleccion/procesos-selectivos-de-cuerposescalas-generales/cuerpo-de-tecnicos-auxiliares-de-informatica-de-la-administracion-del-estado

## Aclaración sobre los libros Adams

- Los Adams en papel de Antonio **no** están accesibles automáticamente.
- Para estudiar sobre esos libros hay que mandar fotos o PDF de los temas concretos.
- Mientras tanto se trabaja con el temario oficial (BOPA/BOE), exámenes oficiales anteriores y el archivo consolidado de contexto ya aportado por Antonio.

## Orden de estudio acordado

Sprint de fundamentos, por estar oxidado:

1. Tema 11 — Hardware, puesto digital, Microsoft 365 e inventario
2. Tema 12 — Representación binaria, estructuras de datos, algoritmos, CSV/JSON
3. Tema 13 — Windows/Linux, procesos, permisos y servicios
4. Tema 14 — IA generativa responsable e inteligencia de negocio
5. Volver al Tema 15-16 — Modelado de datos y SQL

En paralelo, parte general (solo 10 preguntas, pero asegura puntos):
Ley 39/2015, Constitución, RGPD/IA, administración electrónica/ENI y bloque asturiano propio (Estatuto, Leyes 6/1984, 8/1991, 2/1995, Ley 2/2023 de Empleo Público y Ley 2/2011 de igualdad).

Después: resto de temas específicos, supuestos semanales desde la semana 2 y simulacros completos (Asturias 60/70; TAI con exámenes oficiales del INAP clasificados por tema).

## Sesión 28-12-2026

### Tema 15 — Modelado de datos (empezado antes del sprint, recuperado en la sesión)

Primer intento: 1 acierto, 3 fallos, 1 blanco = 0 netos/5.
Tras reteaching y preguntas de recuperación, los conceptos fallados quedaron acertados en formatos nuevos.

Tarjetas de memoria:

- Relación N:M = tabla intermedia con dos FK (y PK compuesta habitual). Una lista dentro de una casilla rompe la 1FN.
- 1FN = una casilla, un valor (atomicidad, sin listas ni grupos repetidos).
- PK identifica · UNIQUE no repite · FK referencia y **sí puede repetirse** (muchos hijos, un padre).
- `ON DELETE CASCADE` borra las hijas · `ON DELETE SET NULL` pone la FK a NULL · `RESTRICT` bloquea.
- Dato repetido en muchas filas (ej. `nombre_departamento` en EXPEDIENTE) = redundancia e riesgo de inconsistencia: va en su propia tabla.

### Tema 11 — Informática básica y puesto digital (cerrado en la sesión)

Primer intento: 3/5 = 2,33 netos. Tras recuperación, los 5 conceptos quedaron acertados.

Tarjetas de memoria:

- CPU/procesador: ejecuta instrucciones y calcula.
- RAM = mesa de trabajo, volátil. SSD/HDD = archivo, persistente.
- Driver/controlador: traductor entre el hardware y el sistema operativo. No acelera la CPU.
- Periférico de entrada+salida: pantalla táctil.
- Inventario de equipos: qué hay, a quién está asignado y en qué estado está.

## Libreta de fallos (primer intento)

| Tema | Fallo | Regla correcta |
|---|---|---|
| 15 | Lista de IDs para una N:M | Tabla intermedia con 2 FK |
| 15 | Creer que la FK impide repetidos | Eso es PK/UNIQUE; la FK sí se repite |
| 15 | Creer que 1FN prohíbe PK compuesta | 1FN = atomicidad; la PK compuesta es válida |
| 15 | Blanco en ON DELETE SET NULL | La FK hija queda a NULL si admite nulos |
| 11 | SSD como memoria que se pierde al apagar | RAM es volátil; SSD/HDD persisten |
| 11 | Driver para acelerar la CPU | Driver = traductor hardware-SO |

Todos los fallos anteriores se recuperaron después con preguntas nuevas en la misma sesión, pero hay que re-testarlos barajados al día siguiente para confirmar que están memorizados.

## Pendiente urgente de Antonio

- Confirmar con justificante guardado: `TAI inscrito sí/no`
- Confirmar con justificante guardado: `Asturias inscrito sí/no`
- Según el archivo de contexto de Antonio, el plazo TAI cerraba el 29-12-2026 y el de Asturias debía presentarse antes del 13-01-2027. Verificar siempre la ficha oficial vigente y no fiarse de webs secundarias.

## Próxima sesión (empezar por aquí)

1. Repaso mezclado y barajado de Tema 11 + Tema 15 (sin avisar qué tema es cada pregunta).
2. Tema 12: representación binaria y codificación, tipos/estructuras de datos (vectores, registros, listas, pilas, colas), organización de ficheros, búsqueda/ordenación básica, CSV y JSON.
3. Seguir con el sprint: Tema 13 y Tema 14, y después volver al 15-16 (SQL) con más base.

## Instrucciones para continuar en otro ordenador

Pegar o leer este archivo y decir: "seguimos desde el repaso mezclado de Tema 11 + 15".

Reglas de trabajo: español, directo, una pregunta interactiva cada vez, corrección inmediata con la regla corta, y nota neta con penalización de 1/3 (blanco = 0, azar puro entre 4 = blanco).
