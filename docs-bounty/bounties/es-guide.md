---
sidebar_label: Guía en español (es)
---

# Guía del colaborador en español: qué son las bounties y cómo reclamar una

> **Nota de idioma:** esta es una traducción al español de las páginas
> oficiales en inglés [What are Bounties?](./what-are-bounties) y
> [How to Claim a Bounty](./how-to-claim). En caso de divergencia, la versión
> en inglés es la referencia oficial. Los términos que se mantienen en inglés
> están enumerados al final de esta página.

## ¿Qué son las bounties?

Las bounties son tareas remuneradas abiertas a cualquier persona de la
comunidad Arrow. Es la forma en que Arrow saca adelante trabajo real sin un
proceso tradicional de contratación, abarcando desde el diseño de hardware y
las herramientas de software hasta el contenido para la comunidad.

### Cómo funciona

Cada bounty es un trabajo con un alcance definido, un entregable
(deliverable), una recompensa y, en la mayoría de los casos, una fecha de
vencimiento. Cualquiera puede reclamar (claim) una bounty, completar el
trabajo y recibir el pago tras la aprobación.

Toda bounty está etiquetada con las [disciplinas de colaborador](/docs/community/disciplines)
que requiere. Son las mismas etiquetas que los colaboradores eligen en el
[mapa de colaboradores](/docs/community/contributor-map), así que el
etiquetado funciona en ambos sentidos: te dice qué necesita una bounty y
ayuda a que las personas adecuadas la encuentren.

El tablero agrupa las bounties en nueve categorías de disciplina:

- **Engineering** (Ingeniería), diseñar y construir la aeronave: mecánica, CAD, electricidad, aerodinámica, energía, propulsión, certificación, seguridad
- **Flight Systems** (Sistemas de Vuelo), el cerebro en el aire: firmware, software, controles, autonomía, telemetría, simulación
- **Flight Ops** (Operaciones de Vuelo), volar, probar y mantenerlas volando: pilotaje, pruebas de vuelo, mantenimiento, soporte, regulación, misiones
- **Manufacturing** (Manufactura), fabricar y enviar piezas reales: impresión 3D, mecanizado, compuestos, ensamblaje, abastecimiento, calidad
- **Design** (Diseño), cómo se ve y se siente Arrow: industrial, interfaz, gráficos
- **Content** (Contenido), enseñar y contar la historia: documentación, medios, redes sociales
- **Growth** (Crecimiento), traer al mundo: marketing, comunidad, desarrollo de negocios
- **Local**, llevar Arrow donde vives: anfitrión de eventos, talleres, vertipuertos
- **Operations** (Operaciones), llevar la maquinaria de la DAO: gobernanza, tokenomics, coordinación, legal, herramientas

Una bounty puede llevar etiquetas de más de una categoría. Algo clasificado
en Engineering puede necesitar también una etiqueta de Manufacturing si el
trabajo termina en una impresora 3D.

### Quién puede participar

Las bounties están abiertas a todo el mundo. No necesitas ser un colaborador
de larga data ni tener ningún rol en la DAO. Si tienes las habilidades para
completar el trabajo, puedes reclamarla.

Algunas bounties necesitan herramientas, hardware o conocimientos
específicos, y unas pocas necesitan un devkit en mano. Lee la issue con
atención antes de reclamar, porque ahí están escritas las restricciones
reales.

### Qué ganarás

Las bounties pagan en USDC, en $ARROW, o en ambos. Al menos uno de los dos
siempre está definido, y cuál depende del trabajo: las tareas de DAO y
gobernanza suelen pagar solo en $ARROW, mientras que las bounties con un
costo externo tienen más probabilidad de incluir USDC.

- **USDC** es una stablecoin, pagada a tu wallet dentro de los 5 días hábiles posteriores a la aprobación
- **$ARROW** es el token de gobernanza de Arrow, que te da voz en la DAO

El tamaño de la recompensa refleja el alcance y la complejidad del trabajo,
así que las bounties más grandes y técnicas pagan más.

### Por dónde empezar

Explora el [tablero de bounties](/bounty) para ver qué está abierto
actualmente y filtra por disciplina para encontrar trabajo acorde a tu
experiencia. Cuando algo te interese, abre la issue de GitHub vinculada. Esa
issue contiene el alcance completo, los entregables y los criterios de
aceptación, y es la versión oficial de la bounty, no la tarjeta del tablero.

## Cómo reclamar una bounty

### Antes de empezar

- Lee la bounty con atención. Cada tarjeta enlaza a una issue de GitHub con
  el alcance completo, los entregables y los criterios de aceptación
- Verifica el estado: solo las bounties **OPEN** (abiertas) están
  disponibles para reclamar
- Verifica también el **assignee** (responsable) de la issue. El tablero se
  actualiza por lotes, así que una bounty que se muestra como OPEN puede ya
  estar asignada a alguien, y la issue es siempre la fuente oficial
- Asegúrate de poder terminar antes de la fecha de vencimiento, si hay una
- Necesitarás una cuenta de GitHub para reclamar y para enviar

### Proceso de reclamación

1. **Encuentra una bounty.** Explora el tablero de [Active Bounties](/bounty) y
   encuentra una bounty OPEN acorde a tus habilidades. Filtra por categoría,
   disciplina, estado o recompensa para acotar la búsqueda. Tanto el botón
   **Apply** como el botón **GitHub** llevan al mismo lugar: la issue de
   GitHub con los requisitos completos.
2. **Comenta para reclamar.** Deja un comentario en la issue de GitHub
   expresando tu intención de trabajar en ella. Incluye una breve nota sobre
   tu enfoque, tu plazo estimado y cualquier experiencia relevante. Un
   colaborador principal (core contributor) confirmará tu reclamación y
   **te asignará la issue**, que es lo que la marca como CLAIMED
   (reclamada). Solo un colaborador tiene una reclamación a la vez. La
   tarjeta del tablero puede tardar un poco en actualizarse, así que
   considera la asignación como lo que vale.
3. **Haz el trabajo.** Completa el trabajo según los criterios de aceptación
   de la issue. Esos criterios son lo que los revisores comprueban, así que
   trátalos como la definición de "terminado" y no como una sugerencia. Si
   tienes preguntas, pregúntalas en el hilo de la issue o en el Discord de
   Arrow. Mantén al equipo actualizado y, si vas con retraso, dilo pronto.
   Las bounties que quedan en silencio pueden reabrirse a otras personas.
4. **Firma el CLA.** Antes de que tu primera contribución pueda fusionarse,
   firma el [Contributor License Agreement](/docs/guides/sign-cla) (Acuerdo
   de Licencia del Colaborador). Toma un minuto y solo hay que hacerlo una
   vez. Vale la pena hacerlo ahora en lugar de dejarlo para el final, porque
   los pull requests de quien aún no lo ha firmado fallan automáticamente en
   la verificación `cla-signed`.
5. **Envía para revisión.** Abre un pull request, o envía tu entregable de la
   forma que describa la issue. Enlaza de vuelta a la issue de la bounty
   para que el revisor tenga el contexto. Los revisores comprueban los
   criterios de aceptación. Si algo no puede cumplirse, dilo en el pull
   request con tu razonamiento en lugar de omitirlo en silencio.
6. **Recibe el pago.** Una vez que tu envío es revisado y aceptado, el pago
   se procesa en USDC y $ARROW. Coordina los datos de pago con un core
   contributor en Discord. **No publiques una dirección de wallet en una
   issue pública de GitHub.** Los pagos suelen procesarse dentro de los 5
   días hábiles posteriores a la aprobación.

### Consejos

- Empieza con bounties más pequeñas para construir un historial en la comunidad
- Si una bounty está CLAIMED por otra persona, sigue la issue de todos
  modos, porque las reclamaciones a veces vencen
- Las bounties marcadas como CLOSED ya no están disponibles; consulta
  [Previous Bounties](./previous-bounties) para el archivo
- ¿No eres desarrollador? Muchas bounties son de Content, Growth o Local y
  no de código, así que filtra por disciplina para encontrarlas
- Si tienes una idea para una bounty, publícala en Discord o ábrela con el
  [formulario de bounty](https://github.com/Arrow-air/website/issues/new?template=bounty.yml).
  Cualquiera puede proponer una, y un core contributor la revisa antes de
  que llegue al tablero

## Nota para mantenedores: términos mantenidos en inglés

Los siguientes términos se mantuvieron en inglés a propósito, porque son las
etiquetas literales usadas en el tablero, en las issues y en las
verificaciones:

- Estados de la bounty: **OPEN**, **CLAIMED**, **CLOSED** y el botón **Apply**
- Nombres de las categorías de disciplina: **Engineering**, **Flight Systems**,
  **Flight Ops**, **Manufacturing**, **Design**, **Content**, **Growth**,
  **Local**, **Operations**
- **assignee**, **core contributor**, **deliverable** y la verificación
  **`cla-signed`**
- **Contributor License Agreement (CLA)**, **Active Bounties** y
  **Previous Bounties** (títulos de páginas oficiales)
- Tokens y siglas: **USDC**, **$ARROW**, **DAO**, **CAD**
