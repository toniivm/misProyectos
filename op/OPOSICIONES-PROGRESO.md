# Oposiciones Antonio — Progreso de estudio

Actualizado: 30-12-2026

## Objetivo y prioridad

- **Prioridad principal:** Técnico de Informática del Principado de Asturias,
  Grupo B, turno libre, 5 plazas (BOPA 11/12/2026, cód. 2026-10112,
  expediente 2026/260602). **INSCRITO y tasa pagada el 30/12/2026**
  (registro telemático 20261485349, 25,71 €, justificante guardado).
  Plazo oficial: 14/12/2026 a **15/01/2027** (corrección: no era 13/01).
- **Red de seguridad:** Técnico Auxiliar de Informática del Estado (TAI), C1,
  código 1188, BOE-A-2026-24839. **INSCRITO** (confirmado por Antonio el
  30/12/2026; justificante pendiente de guardar en la carpeta local).
- SESPA: categoría Técnico/a Especialista de Sistemas y TIC (C1), registro
  REGAGE26e00106099101, alta efectiva 16/01/2027.
- Método: clase breve antes del test, cuestionario interactivo pregunta a
  pregunta, corrección inmediata, libreta de fallos y repaso espaciado
  (1/3/7/14/30 días). Sin promesas de plaza ni de nota 1.
- Plan único vigente: `PLAN_ESTUDIO_UNIFICADO_30DIC_MAYO2027.md`
  (2 h/día, 30/12 → mayo 2027; sustituye el orden de
  `PLAN_ESTUDIO_TAI_2H_MAYO.txt`).

## Fuentes oficiales verificadas

- Asturias Grupo B, BOPA 2026-10112: https://miprincipado.asturias.es/bopa/2026/12/11/2026-10112.pdf
  - Turno libre: 60 preguntas (50 específicas + 10 generales) + 10 reserva,
    70 minutos, fallo -1/3, blanco 0; 0-30 puntos, mínimo 15.
  - 2.º ejercicio: supuestos prácticos, máximo 3 h, 0-30 puntos, mínimo 15.
  - 12 aciertos netos = suelo para lista de empleo temporal, no plaza.
  - Plazo real: hasta el 15/01/2027 (buscador oficial de oposiciones).
- TAI Estado, BOE-A-2026-24839 Anexo V: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24839
  - Ejercicio único: hasta 80 preguntas + supuesto de 20, 120 minutos,
    fallo -1/3. **Hay que marcar el supuesto elegido o no se corrige.**
- IAAP, exámenes de procesos finalizados: https://iaap.asturias.es/seleccion/examenes
- INAP, página del cuerpo TAI: https://www.inap.es/es/seleccion/procesos-selectivos-de-cuerposescalas-generales/cuerpo-de-tecnicos-auxiliares-de-informatica-de-la-administracion-del-estado

## Aclaración sobre los libros Adams

- Los Adams en papel de Antonio **no** están accesibles automáticamente.
- No hace falta mandar fotos sueltas: con Adobe Scan / CamScanner /
  Microsoft Lens / Google Drive se escanea un tema por lotes y se unen
  todas las páginas en **un solo PDF**, que se guarda en la carpeta local.
- Alternativa sin escanear: Adams envía PDF de actualizaciones a compradores
  (servicio Actualiza+, con ticket/ISBN) y el Curso Online incluye los libros
  en digital.
- Mapa de correspondencia ya preparado: `MAPA_ADAMS_28_TEMAS.md`
  (34 temas del programa TAI ↔ 28 temas del BOPA + lo que Adams NO cubre).
- Mientras llega el PDF, se estudia desde el BOPA oficial:
  `APUNTES_COMPACTOS_E1_TEMA11.md` y `TEST_BLOQUE_01_REPASO_MEZCLADO.md`.

## Orden de estudio acordado (plan unificado)

Fase 0 (30/12-10/01): recuperación de los 6 fallos + E1, E2, E3 + G2/G3.
Fase 1 (11/01-14/02): E4-E11 (IA, modelado, SQL, programación, POO,
  arquitecturas, web, accesibilidad) + G4-G7 y repaso G8-G10.
Fase 2 (15/02-21/03): E12-E18 (sistemas, BD/nube, redes, servicios,
  identidades, monitorización, ENS RD 311/2022 y CCN-STIC 800) + supuestos.
Fase 3 (29/03-18/04): test masivo barajado + 2 supuestos/semana + simulacros.
Fase 4 (19/04-examen): simulacros completos cronometrados + repaso ligero.

Rutina diaria (2 h): 15 min libreta mezclada · 40 min teoría · 20 min
esquema manuscrito · 35 min test una pregunta a la vez · 10 min libreta.
Sábado: supuesto práctico (2 h). Domingo: 30 min flashcards.

## Libreta de fallos (primer intento)

| Tema | Fallo | Regla correcta |
|---|---|---|
| 15 | Lista de IDs para una N:M | Tabla intermedia con 2 FK |
| 15 | Creer que la FK impide repetidos | Eso es PK/UNIQUE; la FK sí se repite |
| 15 | Creer que 1FN prohíbe PK compuesta | 1FN = atomicidad; la PK compuesta es válida |
| 15 | Blanco en ON DELETE SET NULL | La FK hija queda a NULL si admite nulos |
| 11 | SSD como memoria que se pierde al apagar | RAM es volátil; SSD/HDD persisten |
| 11 | Driver para acelerar la CPU | Driver = traductor hardware-SO |

Todos se recuperaron en la misma sesión, pero hay que re-testarlos barajados
(en `TEST_BLOQUE_01_REPASO_MEZCLADO.md`) y a 1/3/7/14/30 días.

## Próxima sesión (empezar por aquí)

1. Corregir `TEST_BLOQUE_01_REPASO_MEZCLADO.md` (12 preguntas mezcladas,
   sin pista de tema, nota neta con −1/3).
2. Seguir la Fase 0 del plan unificado: E2 (representación binaria,
   estructuras de datos, CSV/JSON).
3. Cuando exista un PDF de Adams: `MAPA_ADAMS_28_TEMAS.md` + apuntes compactos.

Instrucciones para continuar en otro ordenador o desde el móvil:
pegar este archivo y decir «seguimos desde el plan unificado, fase 0, test 01».

Reglas de trabajo: español, directo, una pregunta interactiva cada vez,
corrección inmediata con la regla corta y nota neta con penalización de 1/3
(blanco = 0, azar puro entre 4 = blanco).
