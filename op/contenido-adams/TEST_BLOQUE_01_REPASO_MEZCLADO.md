# TEST 01 — REPASO MEZCLADO (Tema 11 + Tema 15 + BOPA E1)

Sin pista de tema (barajado a propósito). 12 preguntas, 4 opciones, solo una correcta.
**Acierto +1 · Error −1/3 · Blanco 0.** Si no descartas al menos una, deja en blanco.
Objetivo de este bloque: **≥ 9 netos de 12** para darlo por fijado.

---

**1.** En `INCIDENCIA`, `id_tecnico` referencia a `TECNICO(id)`. ¿Qué garantiza **por sí sola** la `FOREIGN KEY`?
A) Que no se repita ningún valor de `id_tecnico` en `INCIDENCIA`.
B) Que cada valor de `id_tecnico` exista en `TECNICO(id)` y puede repetirse en varias incidencias.
C) Que `id_tecnico` sea la clave primaria de `INCIDENCIA`.
D) Que al borrar un técnico se borren automáticamente todas sus incidencias.

**2.** Al apagar el ordenador, ¿qué componente **PIERDE** su contenido?
A) SSD
B) Disco duro (HDD)
C) RAM
D) Memoria USB

**3.** ¿Cuál es la función principal de un controlador (*driver*)?
A) Aumentar la frecuencia de la CPU.
B) Traducir las instrucciones del sistema operativo para que el hardware las ejecute.
C) Comprimir los archivos almacenados en el disco.
D) Sustituir al sistema operativo cuando falla.

**4.** En `PEDIDO`, la columna `productos` contiene en una sola casilla `'lápiz, mouse, teclado'`. ¿Qué regla se incumple?
A) Segunda forma normal (2FN).
B) Primera forma normal (1FN): atomicidad, una casilla un valor.
C) Integridad referencial.
D) Ninguna: los valores separados por comas son válidos.

**5.** `ALUMNO` y `CURSO` se relacionan N:M. ¿Cómo se representa correctamente en el modelo relacional?
A) Añadiendo una columna con la lista de IDs de cursos en `ALUMNO`.
B) Una tabla intermedia con dos claves foráneas (`id_alumno`, `id_curso`).
C) Una única FK en `ALUMNO` que se repite para cada curso.
D) Dos claves primarias distintas en `CURSO`.

**6.** Una FK `id_dept` tiene `ON DELETE SET NULL`. ¿Qué pasa al borrar un departamento?
A) Se borran automáticamente todos los empleados de ese departamento.
B) `id_dept` queda a NULL en los empleados (si la columna admite nulos).
C) Se bloquea el borrado del departamento.
D) Se crea un departamento vacío de sustitución.

**7.** ¿Cuál de estos periféricos es de **entrada y salida** a la vez?
A) Teclado
B) Monitor sin funciones táctiles
C) Pantalla táctil
D) Impresora

**8.** ¿Qué información debe recoger un inventario de equipos?
A) Únicamente los números de serie.
B) Qué hay, a quién está asignado y en qué estado está.
C) Solo la dirección IP de cada equipo.
D) Solo la marca del procesador.

**9.** En Microsoft 365, ¿qué servicio se usa principalmente para **almacenar archivos en la nube** y compartirlos?
A) Teams
B) OneDrive
C) Outlook
D) PowerPoint

**10.** En `INCIDENCIA`, `id_tecnico` es FK a `TECNICO(id)`. ¿Pueden existir varias incidencias con el mismo `id_tecnico`?
A) No: la FK impide cualquier repetición.
B) Sí: la FK solo exige que el valor exista en `TECNICO`, y puede repetirse.
C) Solo si `id_tecnico` es además clave primaria de `INCIDENCIA`.
D) Solo si no se ha definido `ON DELETE CASCADE`.

**11.** ¿Cuál es la función principal de un **router** en una red?
A) Conectar redes distintas y encaminar paquetes entre ellas.
B) Almacenar los archivos de los usuarios en la nube.
C) Traducir el hardware al sistema operativo.
D) Imprimir los documentos de la red.

**12.** Con error −1/3 y blanco 0, si entre 4 opciones **no descartas ninguna**, ¿qué conviene hacer?
A) Responder al azar: el valor esperado es +0,25.
B) Dejar en blanco (0), porque responder al azar tiene valor esperado 0 y solo añade riesgo.
C) Marcar siempre la opción A.
D) Marcar dos opciones a la vez.

---

## CLAVE Y CORRECCIÓN CORTA (no mirar hasta contestar)

| # | Respuesta | Regla corta |
|---|---|---|
| 1 | **B** | La FK referencia y **sí se repite**; lo que prohíbe repetidos es PK/UNIQUE. D es `ON DELETE CASCADE`, no la FK sola |
| 2 | **C** | **RAM es volátil**; SSD/HDD/USB persisten |
| 3 | **B** | Driver = **traductor** hardware ↔ SO; no acelera la CPU |
| 4 | **B** | **1FN = una casilla, un valor** (sin listas ni grupos repetidos) |
| 5 | **B** | Relación **N:M = tabla intermedia con 2 FK** |
| 6 | **B** | `SET NULL` pone la FK hija a **NULL** (si admite nulos); `CASCADE` borra; `RESTRICT` bloquea |
| 7 | **C** | **Pantalla táctil** = entrada (tacto) + salida (visualización) |
| 8 | **B** | Inventario = **qué hay, a quién, en qué estado** |
| 9 | **B** | **OneDrive** = archivos en la nube; Teams = colaboración; SharePoint = bibliotecas de equipo |
| 10 | **B** | Refuerzo de la regla 1: **la FK sí se repite** (muchos hijos, un padre) |
| 11 | **A** | Router **interconecta redes distintas**; switch conmuta dentro de una LAN |
| 12 | **B** | Azar entre 4 = 1·1/4 − (1/3)·3/4 = **0**; sin descartar, blanco |

## Hoja de cálculo de nota neta

```
Aciertos: ___   Errores: ___   Blancos: ___
Nota neta = Aciertos − Errores/3 = ______ / 12
Fallo marcado para la libreta: _______________________
Repaso programado: 1 día (___) · 3 días (___) · 7 días (___) · 14 (___) · 30 (___)
```
