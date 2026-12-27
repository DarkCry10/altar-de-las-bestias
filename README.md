# El Altar de las Bestias · DarkCry 1.0

Playtest Digital 1.1 — simulador local del modo asimétrico 26 vs. 30, alineado con **El Altar de las Bestias (Modo Asimétrico v3.0) — Hoja Cerrada de Mazos y Reglas**.

## Preparación y modos
- J1: 26 cartas (16 máscaras + 10 soportes). I.B. · Doggy inicia fuera del mazo y J1 roba cuatro cartas.
- J2: 30 cartas (28 moldes + 2 modificadores), mano inicial de cinco y mulligan único opcional.
- Contra la IA (J1 contra heurística de J2) o dos jugadores locales en el mismo dispositivo.
- Umbral Cold Law seleccionable: 8 cartas (estándar) o 10 (variante Sello de la Pira).
- Escalera oficial: Doggy → Kittens → Panthera leo → Sello Kitsune.

## Reglas automatizadas en esta revisión
- Cortafuegos DCX desde la mano: interrupción de castigos Hunter contra I.B., pago exacto de una carta a Pira y límite de una vez por choque.
- Contadores de captura, Cold Law, bloqueos, ventanas de LuckyCharm y victoria por Ronda 12.
- Taste like bear: el Deshielo se suma en Fase 4, con comparación de PWR si Bear lleva modificador.
- Locked Door, Huida Física, Captivity y Hambre intacta.
- Nemean Skin: fuego amigo, Reclusión, retorno a J2 y tope de dos retornos.
- Huida de las tres variantes Escaso de Young Wolf, con una huida por copia.
- Adonis / Efecto Neblina, Gloom Grass, Cow, Panthera tigris y Falso Cazador.
- Mulligan de J2 y variante de Pira a 10 cartas.

## Publicar con GitHub Pages
1. Abre Settings → Pages en el repositorio.
2. En Build and deployment, elige Deploy from a branch.
3. Selecciona `main` y la carpeta `/(root)`, y guarda.
4. Cuando termine el despliegue, abre https://darkcry10.github.io/altar-de-las-bestias/.

## Arte y procedencia
La carpeta compartida de Dropbox `altar-github/cards/` contiene 16 máscaras, 28 moldes y 14 extras. `assets.js` referencia las vistas previas de esos originales; no duplica ni mueve los archivos maestros. Mantén accesible la carpeta compartida.

## Alcance y notas de prueba
- No incluye multijugador por internet.
- La IA es heurística y no representa una estrategia óptima del Mundo Externo.
- La interfaz solicita confirmación y selección cuando se paga el Cortafuegos desde la mano.
- La hoja v3.0 incluye decisiones situacionales y resoluciones simultáneas que todavía deben contrastarse en partidas físicas; el resultado digital sigue siendo un playtest, no una certificación formal de equilibrio.
- El arte se carga desde las vistas previas Dropbox; puede migrarse a rutas locales más adelante.

Reglas: **El Altar de las Bestias — Hoja Cerrada de Mazos y Reglas (Modo Asimétrico v3.0)**.
Canon: **El bestiario de DCX (Therian Collection Part 2)**.
