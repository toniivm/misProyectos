# MAPA ADAMS (TAI) ↔ 28 TEMAS DEL PRINCIPADO (BOPA 2026-10112)

Preparado el 30/12/2026. Fuentes: BOE-A-2026-24839 Anexo V (programa oficial del
Cuerpo de Técnicos Auxiliares de Informática del Estado, 34 temas: I-1..9, II-1..6,
III-1..9, IV-1..10) y BOPA 11/12/2026 código 2026-10112 Anexo II (28 temas:
10 generales G1..G10 + 18 específicos E1..E18).

**Estado:** mapa de trabajo basado en los dos programas oficiales. Cuando escanees
tus libros Adams y yo lea el PDF, relleno la columna «Libro/tema Adams» con la
numeración y páginas exactas de tu edición.

## Cómo leer la cobertura

- `DIRECTO` = Adams lo cubre casi completo; sirve tal cual.
- `PARCIAL` = Adams cubre la base, pero hay que añadir normativa o matices del Principado.
- `NO` = Adams NO lo trae; hay que prepararlo aparte (bloque asturiano / ENS asturiano).

## PARTE GENERAL (10 temas → 10 de las 60 preguntas del test)

| BOPA | Tema oficial del Principado | Adams / TAI (BOE Anexo V) | Cobertura | Qué añadir |
|---|---|---|---|---|
| G1 | Constitución: preliminar, Título I, Título VIII | I-1 (CE), I-2 (Cortes/TC), I-9 (organización territorial) | DIRECTO | Título VIII con detalle de competencias autonómicas |
| G2 | Estatuto de Autonomía del Principado: preliminar, Títulos I y II | — | **NO** | **Ley Orgánica 7/1981, de 30 de diciembre** (BOE-A-1982-634), reformada por LO 1/1991, LO 1/1994 y LO 1/1999: preliminar arts. 1-9, Título I arts. 10-21, Título II arts. 22-35 |
| G3 | Ley 6/1984 del Presidente y Consejo de Gobierno; Ley 8/1991 de Organización de la Administración | — | **NO** | Textos íntegros de ambas leyes asturianas |
| G4 | Ley 39/2015: preliminar, Título I, IV y V | I-11 aparece en otro anexo; en TAI se cubre vía I-8/I-9 | **NO** en TAI | LPACAP art. 1-19, 35-79, 106-128 (revisión de oficio, recursos) |
| G5 | Ley 2/1995 de Régimen Jurídico de la Administración del Principado | — | **NO** | Ley asturiana 2/1995 completa |
| G6 | Ley 2/2023 de Empleo Público: art. 2, Títulos II, VIII y IX | I-4 (TREBEP, derechos, disciplina) | PARCIAL | Sustituir TREBEP por la ley asturiana: ámbito, clases de empleados, derechos/deberes, régimen disciplinario |
| G7 | Ley 2/2011 de igualdad de mujeres y hombres y erradicación de la violencia de género | I-5 (igualdad, violencia de género, LGTBI, discapacidad) | PARCIAL | Ley asturiana 2/2011 concreta |
| G8 | Protección de datos, derechos digitales y regulación de IA: RGPD, LOPDGDD, responsable/encargado/DPO, brechas | I-7 (RGPD, derechos digitales, Reglamento europeo de IA) | DIRECTO | Añadir LOPDGDD 3/2018 y art. de brechas (72 h) |
| G9 | Acceso electrónico: sedes, canales, puntos de acceso, identificación y autenticación; infraestructuras comunes | I-9 (sedes, canales, identificación, autenticación), I-6 (firma/DNIe) | DIRECTO | Infraestructuras y servicios comunes (ENS/ENI) |
| G10 | Gestión electrónica: registros, notificaciones; nociones de ENI (RD 4/2010) | I-8 (registros, notificaciones, ENS/ENI, CCN-STIC 800) | DIRECTO | RD 4/2010 ENI con detalle; RD 311/2022 se ve en E18 |

> **Aviso importante:** de los 10 generales, **5 (G2, G3, G4, G5 y G7-parcial) NO están en Adams**.
> Son normativa exclusiva del Principado. Para asegurar 7-8/10 en esta parte, prepáralos
> con apuntes propios a partir del BOPA (ya tienes `ANEXO_II_PROGRAMA_TURNO_LIBRE.txt`).

## PARTE ESPECÍFICA — BLOQUE I. Tecnología básica (4 temas)

| BOPA | Tema oficial | Adams / TAI | Cobertura | Notas |
|---|---|---|---|---|
| E1 | Informática básica, puesto digital, Microsoft 365; arquitectura, periféricos, conectividad, controladores, inventario | II-1 (arquitectura), II-2 (periféricos), I-9 (puesto) | PARCIAL | Añadir Microsoft 365 y gestión de inventario de equipos (no aparece tal cual en TAI) |
| E2 | Representación binaria, codificación, estructuras de datos, algoritmos, ficheros, CSV/JSON | II-3 (tipos abstractos, estructuras, ficheros, algoritmos, formatos) | DIRECTO | Repasar binario/ASCII-UTF8 y CSV/JSON explícitamente |
| E3 | Sistemas operativos: Windows y Linux en servidor y puesto, procesos, memoria, archivos, volúmenes, usuarios, grupos, permisos, servicios, móviles | II-4 (SO: Windows, Unix/Linux, móviles), IV-1 (administración SO) | PARCIAL | Añadir procesos/memoria/volúmenes/permisos/servicios con detalle de comandos |
| E4 | IA generativa (uso responsable, protección de información, verificación) e inteligencia de negocio (indicadores, cuadros de mando) | II-6 (IA, uso responsable, BI, cuadros de mando, OLTP/OLAP) | PARCIAL | Añadir verificación de resultados y alucinaciones (redacción BOPA) |

## PARTE ESPECÍFICA — BLOQUE II. Desarrollo de sistemas (7 temas)

| BOPA | Tema oficial | Adams / TAI | Cobertura | Notas |
|---|---|---|---|---|
| E5 | Modelado de datos, entidades, atributos, relaciones, cardinalidades; diseño lógico/físico; modelo relacional, claves, restricciones, integridad referencial, normalización | III-1 (modelado, normalización), II-5 (SGBD) | DIRECTO | **Tu punto débil (libreta de fallos): N:M, FK, 1FN, ON DELETE** |
| E6 | Lenguajes de interrogación: ANSI SQL, procedimientos almacenados, eventos y disparadores | III-3 | DIRECTO | Practicar SQL a mano |
| E7 | Lenguajes de programación, scripting y automatización; variables, tipos, control, funciones, recursividad, ficheros, RPA, excepciones | III-2 (lenguajes), III-9 (repositorios/CI-CD) | PARCIAL | Añadir scripting, RPA y tratamiento de excepciones |
| E8 | POO y plataformas de desarrollo: clases, objetos, encapsulación, herencia, composición, polimorfismo, diagramas de clases, Java | III-4 (POO, UML), III-5 (Java EE/Jakarta EE y .NET) | DIRECTO | Diagramas de clases básicos |
| E9 | Arquitecturas cliente-servidor, multicapa, orientadas a servicios; HTTP/HTTPS, códigos de estado, SOAP, API REST, mensajería, documentación | III-6 (cliente/servidor, multicapas, servicios web) | PARCIAL | Añadir SOAP vs REST, códigos HTTP, mensajería, OpenAPI |
| E10 | Aplicaciones web: front-end y servidor, multiplataforma, HTML/XML, navegadores, lenguajes web | III-7 | DIRECTO | — |
| E11 | Accesibilidad, usabilidad y seguridad en el desarrollo: diseño universal, etiquetado, contraste, teclado, mensajes de error, validación en servidor, control de acceso | III-8 (accesibilidad, diseño universal, seguridad en desarrollo) | PARCIAL | Añadir comprobaciones concretas de formularios y validación en servidor |

## PARTE ESPECÍFICA — BLOQUE III. Sistemas y comunicaciones (7 temas)

| BOPA | Tema oficial | Adams / TAI | Cobertura | Notas |
|---|---|---|---|---|
| E12 | Administración de sistemas y soporte técnico: instalación, configuración, actualización, CLI y GUI, soporte presencial/remoto, incidencias y escalado | IV-1 (administración SO), IV-5 (gestión de incidencias, control remoto) | DIRECTO | Incidencias: registro, priorización, diagnóstico, resolución, escalado |
| E13 | Bases de datos, almacenamiento, virtualización y nube: usuarios, permisos, índices, backups y restauración, contenedores, microservicios, IaaS/PaaS/SaaS | IV-2 (BD, backup, virtualización), IV-3 (contenedores, microservicios, cloud) | DIRECTO | Añadir «pruebas de restauración» e «índices/rendimiento» |
| E14 | Redes: medios, equipos, OSI y TCP/IP, IPv4/IPv6 y subredes, LAN/WAN/inalámbricas, Ethernet, VLAN, encaminamiento, cableado | IV-6, IV-7, IV-10 (comunicaciones, OSI/TCP-IP, redes locales) | PARCIAL | Añadir IPv6, subredes, VLAN, encaminamiento y cableado con detalle |
| E15 | Servicios de red, acceso remoto y seguridad de comunicaciones: DNS, DHCP, correo, TLS, cortafuegos, VPN, diagnóstico IP/puertos/nombres | IV-3 (correo), IV-8 (HTTP/HTTPS/SSL-TLS), IV-9 (VPN, seguridad perimetral) | PARCIAL | Añadir DNS y DHCP con detalle y comandos de diagnóstico (ipconfig, nslookup, ping, netstat) |
| E16 | Gestión de identidades y accesos: directorios, cuentas de usuario/servicio, grupos, roles, autenticación, autorización, federación, SSO, MFA, altas/bajas, mínimo privilegio | IV-4 (gestión de usuarios en LAN), IV-5 (seguridad lógica) | PARCIAL | Añadir federación, SSO, MFA, roles y revisión/revocación de permisos |
| E17 | Operación, monitorización y gestión de servicios TIC: catálogo, niveles de servicio, incidencias/peticiones/problemas/cambios, métricas, registros y trazas, disponibilidad, latencia, alertas, causas | IV-5 (gestión de incidencias), IV-4 (monitorización) | PARCIAL | Es un tema nuevo redactado como ITIL/observabilidad: catálogo, SLA, problemas, cambios, trazas, umbrales |
| E18 | Seguridad de la información, ENS y continuidad: CIA, activos, amenazas, riesgos, controles, criptografía, bastionado, parches, malware, **RD 311/2022**, **guías CCN-STIC 800**, auditoría, incidentes, continuidad | I-8 (ENS, CCN-STIC 800), IV-5 (seguridad física/lógica, criptografía) | PARCIAL | **RD 311/2022 al detalle**: principios, requisitos mínimos, categorización (bajo/medio/alto), medidas, auditoría y conformidad; continuidad y recuperación |

## Temas de Adams (TAI) que NO aparecen en el BOPA de Asturias

No los estudies para el Principado (sí para el TAI):
- TAI I-2 (Cortes/TC/Defensor), I-3 (Gobierno), I-4 parte TREBEP/Agenda 2030,
  I-5 parte LGTBI/discapacidad, I-6 DNIe/Agenda Digital, I-11..I-16 del temario
  antiguo de ofimática (Word/Excel/Access/Outlook/Teams) — el BOPA de Asturias
  solo pide «entorno Microsoft 365» dentro de E1.
- TAI IV-5 parte CPD físico / firma digital; TAI III-5 .NET y III-9 Git/CI-CD/ágiles
  (en Asturias solo se pide una mención a repositorios dentro de E7 si acaso).

## Orden de ataque recomendado (2 h/día hasta mayo)

1. **E1 + E2 + E3 + E4** (Bloque I, 4 temas): base directa de Adams II-1..II-6.
2. **E5 + E6** (modelado y SQL): tu libreta de fallos; Adams III-1 y III-3.
3. **E7..E11** (Bloque II): Adams III-2..III-8 + relleno de HTTP/SOAP/REST/accesibilidad.
4. **E12..E18** (Bloque III): Adams IV-1..IV-10 + relleno de DNS/DHCP, identidades,
   monitorización y RD 311/2022 + CCN-STIC 800.
5. **Bloque asturiano (G2, G3, G4, G5, G6, G7)** en paralelo, 20 min/día: es lo que
   Adams NO cubre y donde se ganan los 10 generales.

## Cómo cerrar este mapa con tus libros en físico

1. Escanea **un libro** a un único PDF (Adobe Scan / Microsoft Lens / Google Drive → Escanear).
2. Ponlo en `D:\Escritorio\inscripcion\SESPA_Informatico\` con nombre `ADAMS_TAI_*.pdf`.
3. Dime «leo el PDF»: abro el PDF **una sola vez**, ajusto la numeración/páginas
   exactas de tu edición en esta tabla y genero un archivo compacto de estudio.
4. A partir de ahí, el estudio diario **no relee el PDF**: usa esta tabla + apuntes
   compactos + test con penalización −1/3 (blanco = 0).
