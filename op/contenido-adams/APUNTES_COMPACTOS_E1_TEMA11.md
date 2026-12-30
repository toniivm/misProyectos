# APUNTES COMPACTOS — BOPA E1 / Tema 11 (Informática básica y puesto digital)

Base: BOPA 11/12/2026 Anexo II, tema E1 + libreta de fallos de Antonio
(`toniivm/misProyectos/op/OPOSICIONES-PROGRESO.md`). Sin datos personales.
Cuando llegue el PDF de Adams Bloque II temas 1-2, se amplía con sus páginas.

## 1. Arquitectura de ordenadores (reglas cortas)

| Concepto | Regla corta |
|---|---|
| CPU / procesador | **Ejecuta instrucciones y calcula**. No almacena datos de forma persistente |
| RAM | **Mesa de trabajo**, volátil: se pierde al apagar |
| SSD / HDD | **Archivo**, persistente: NO se pierde al apagar (SSD = chips, HDD = discos giratorios) |
| Driver / controlador | **Traductor** entre hardware y sistema operativo. **No acelera la CPU** |
| Bus | Canal por el que viajan datos entre CPU, RAM y periféricos |
| Fuente de alimentación | Convierte corriente de la red en voltajes internos |

**Periféricos**
- Entrada: teclado, ratón, escáner, micrófono, webcam.
- Salida: monitor, impresora, altavoces.
- **Entrada + salida: pantalla táctil** (y dispositivos multifunción).
- Impresión, visualización, digitalización y **videoconferencia** (cámara + micrófono + altavoces).

## 2. Conectividad e inventario

- **Router**: conecta **redes distintas** y encamina paquetes (no es un switch).
- **Switch**: conecta equipos dentro de la **misma LAN** y conmuta por dirección MAC.
- **Punto de acceso (AP)**: da acceso Wi-Fi a la red cableada.
- **Inventario de equipos**: qué hay, **a quién está asignado** y **en qué estado está**
  (alta, asignado, averiado, baja). No es solo una lista de números de serie.

## 3. Entorno Microsoft 365 (BOPA E1)

| Servicio | Para qué sirve |
|---|---|
| **OneDrive** | Almacenamiento de archivos **en la nube** y compartir/sincronizar |
| **SharePoint** | Portales y bibliotecas documentales compartidas de equipo/organización |
| **Teams** | Colaboración: chats, reuniones, canales, llamadas |
| **Outlook** | Correo, calendario, contactos |
| **Word / Excel / PowerPoint** | Documentos, hojas de cálculo, presentaciones |
| **Intune / Entra ID** | Gestión de dispositivos e **identidades/accesos** (enlaza con E16) |

## 4. Repaso de los 6 fallos de tu libreta (Tema 15 — modelado)

| Regla | Enunciado corto |
|---|---|
| Relación N:M | **Tabla intermedia con 2 FK** (y PK compuesta habitual) |
| FK vs PK/UNIQUE | La **FK SÍ se repite** (muchos hijos, un padre). Lo que prohíbe repetidos es PK/UNIQUE |
| 1FN | **Una casilla, un valor** (atomicidad; sin listas ni grupos repetidos). **No prohíbe PK compuesta** |
| `ON DELETE SET NULL` | La FK de la fila hija queda a **NULL** (si admite nulos) |
| `ON DELETE CASCADE` | **Borra** las filas hijas |
| `RESTRICT` | **Bloquea** el borrado del padre si hay hijos |
| Redundancia | Dato repetido en muchas filas (ej. `nombre_departamento` en EXPEDIENTE) → va en su propia tabla |

## 5. Regla de oro del test (Principado y TAI)

- Acierto **+1** · Error **−1/3** · Blanco **0**.
- Azar puro entre 4 opciones: valor esperado = 1·1/4 − (1/3)·3/4 = **0**.
- **Si no descartas al menos una opción → deja en blanco.**
- Nota neta = aciertos − errores/3. En el Principado, **12 aciertos netos**
  en el 1.er ejercicio = entrada en lista de empleo; 15/30 = mínimo para aprobarlo.
