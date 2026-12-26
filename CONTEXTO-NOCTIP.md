# NOCTIP — Contexto completo (actualizado 26-12-2026, sesión OpenCode)

Resumen operativo en `recovery-system/AGENTS.md` (web). Este archivo = estado de producto/decisión.
Sin secretos. No inventar datos fuera de aquí; si algo no consta, preguntar.

## Reglas fijas de Antonio
- Nombre **Noctip se queda siempre** (dominio/DNS pagados). No proponer cambiarlo.
- Español, directo, trabajo terminado antes que preguntas. Rebuscar y comparar antes de decidir; un ganador claro con números.
- **No contactar proveedores, no comprar, no publicar, no gastar** sin OK explícito para esa acción concreta.
- Nunca claves/contraseñas en chat ni fotos. Distinguir hecho observado / estimación / claim de tercero.
- SpotMap es otro proyecto: no mezclar salvo que lo pida.

## Tienda hoy (gafas, verificada en vivo 26-12-2026)
Gafas amarillas UV400 con laterales sobre graduadas, 24,99 € (packs 39,99/54,99 €), envío gratis,
30 días, 2 años. Sin reseñas reales todavía. Web en Firebase Hosting (despliegue GitHub Actions
`deploy_frontend.yml`), backend en Render (`misproyectos-neyj.onrender.com`, rootDir `server`),
pedidos en Firestore `orders` (solo servidor; reglas del repo niegan lectura cliente).
Competencia: TovaNoche 24,90 € 24/48h; Amazon ES desde ~12,99 €; TikTok Shop 13,99 $. Ciencia débil:
JAMA Ophthalmology 2019 (n=22) sin mejora de detección de peatones con lentes amarillas.

## Comparativa de producto (25-12-2026, re-puntuada 26-12-2026)
Criterios 1-10: dolor, demo, diferenciación, margen/ticket, envío, riesgo, encaje Noctip.
- **Kit Blackout personal** (antifaz 3D + tapones): 51/70 re-puntuado (60/70 en primera pasada).
  Dolores: 23% turnos en España, 10,8% noche (INE EPA 2025), 57% problemas de sueño (Takeda).
  Mercado probado: Amazon US «sleep mask» ~3M uds/año, «loop earplugs» ~2,5M uds/año; precio medio ~19-26 $.
- **Sistema habitación blackout** (panel portátil + sellado + kit): 51/70. Sleepout vende a $129
  (150k clientes declarados, 4,8/5 828 reseñas); Tommee Tippee 24,99 £/€ (4,4/5, 7.189 en Amazon.es).
  Demo en 3 segundos, ticket alto; contra: peso/tallas de ventana, persianas españolas.
- Plafón LED sensor pack 2: 37/70 (nicho UK «Fail», ancla Amazon 17-28 €, batería/WEEE).
- Gafas laterales solas: 40/70 (commodity, contribución ~9,9 €, claims débiles).

## Calidad (revisión 26-12-2026, recomendación no decisión)
Kit defendible solo medio-premium: coste puesto España **10-14 €/kit**, precio **54,90 €** (pack 2 89,90 €),
CAC admisible ~≤18-20 €. Genérico Alibaba «premium» a 49,90 € = no. Gates con muestra dorada:
blackout nariz/laterales ≥9/10 sin nadie <7; lado ≥8/10; tapones sin dolor en ≥8/10 tras elegir talla;
paquete <200 g. Proveedores shortlist SIN contactar: Jiangyin Sian (kit completo, docs EN 352-2 de
modelos SA-1-3/SA-1-11S a verificar por modelo exacto), Aofeite/AOFIT (antifaz), Poblex Turquía
(tapones UE). Vetado todo clon de Loop/Bollsen (diseño/textos) sin confirmación escrita.

## Replanteamiento (pendiente de decisión)
No comprar stock ni lanzar kit B2C en frío. Validación 14 días: sistema habitación 89,90 € (líder),
kit 54,90 € (control), B2B desde 50 uds; depósito reembolsable 5-10 €; contenido para turnos.
Cortes: sistema sigue si ≥30 depósitos o conversión ≥1,5% con ≥1.000 visitas y muestra pasa;
kit se rehabilita si conversión ≥2% o CAC ≤18 €; B2B si de 50 contactos ≥5 respuestas/2 reuniones/1 piloto.
Presupuesto aprobado por Antonio (26-12-2026, esta sesión): **30-40 €** para pensar/testear.

## Estado exacto hoy (OpenCode, 26-12-2026 noche)
Hecho: web de gafas auditada y mejorada (fotos reales de vídeos, franja home, galería 7 imgs,
2 vídeos visibles, redirecciones slugs viejos, tienda sin «-0%»); Meta conectado vía Pipeboard
(cuenta act_1401326164315473, EUR, activa, gasto 0 €): campañas «Noctip — Ventas ES» y
«Noctip — Tráfico ES» EN PAUSA, 4 vídeos + 3 fotos subidos a biblioteca; Render conectado;
skill `meta-ads-analyzer` instalada. TikTok: conector añadido, autorización pendiente (para más tarde).
Stripe: abandonado por decisión de Antonio.
No hecho: Página de Facebook «Noctip» ni píxel (solo creables en la web de Meta; verificados
ausentes 26-12), Instagram vinculado, proveedores contactados (0), muestras, stock, landing Blackout,
anuncios activos, marca registrada en EUIPO.
Pendiente de Antonio: (1) qué comprar con 30-40 € como cesta de control (kit ~10,99 € y/o cortina
Tommee Tippee 24,99 € en Amazon.es = 35,98 € ambos); (2) ruta final tras el test (kit vs sistema);
(3) Página+píxel de Meta; (4) datos: capital, cámara/contenido, B2B sí/no, datos tienda gafas.

## Plan de aterrizaje gratuito (preparado 26-12-2026, sin publicar ni gastar)
Decisión de compra: Antonio dijo «todavía no» a la cesta el 26-12-2026. Nada comprado.
Producto elegido para validar: **Kit Blackout personal** (antifaz 3D + tapones). Sistema habitación
queda como upsell/fase 2 si el test de la cortina de control lo justifica.

Estructura de landing (patrón Bollsen/Loop/Sleepout, sin inventar prueba social ni dB):
1. Hero: demo en vídeo de linterna (luz nasal = fracaso visible) + titular «Duerme de día como si fuera de noche».
2. Dolor de turnos con datos (23% turnos España, 10,8% noche) + «para quién / para quién no».
3. Gates en lenguaje llano: blackout real nariz/laterales, dormir de lado sin presión, tapones por tallas.
4. Qué incluye el kit + paquete <200 g + precio 54,90 € y pack pareja con precio por unidad.
5. Prueba 60 noches (subir a 100 solo con datos de devoluciones), devolución sencilla, pago seguro.
6. FAQ honesta: alarmas se oyen, sin claims médicos, sin «silencio total», sin dB sin ensayo.
7. Comparativa kit vs antifaz barato (con la muestra dorada real, no antes).

5 guiones cortos para grabar con la muestra (formato 9:16, gancho en 2 s):
1. Salida de turno 08:07: luz y ruido → antifaz puesto → negro. «Esto es dormir de día.»
2. Test linterna: «Si entra luz por la nariz, no es blackout. Mira el contorno.»
3. De lado sin dolor: «El problema no es dormirse. Es aguantar de lado 6 horas.»
4. Pareja que ronca: «No puedo cambiar sus ronquidos. Sí mi lado de la cama.»
5. Tallas de tapones: «Cuatro tallas, diez segundos. El que aprieta, fuera.»

RFQ listo para enviar cuando Antonio dé OK (no enviado): a Sian (kit completo) y Aofeite (antifaz
mejor modelo) + Poblex (tapones UE). Pedir: nivel medio-premium (no el barato), materiales/medidas/
dureza Shore A, muestra dorada firmada, precios 300/1.000/3.000, MOQ logo/packaging, DDP España
cerrado para muestras, documentos UE del modelo exacto (tapones; antifaz no cubre EN 352),
confirmación escrita de diseño propio/genérico NO infractor tipo Loop, y aviso de prueba con
10 probadores y gates medibles. Comparar respuestas en tabla antes de pagar muestras.
