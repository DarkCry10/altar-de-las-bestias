# El Altar de las Bestias · DarkCry 1.0

Playtest Digital 1.0 — simulador local del modo asimétrico 26 vs. 30, construido a partir de la carpeta altar-github de Dropbox y del Manual Oficial Homologado v2.0.

## Qué incluye
- Modo contra IA y modo local para dos personas.
- Mazo J1: 16 máscaras y 10 soportes. I.B. · Doggy inicia en el campo.
- Mazo J2: 28 moldes y 2 modificadores.
- Escalera oficial: Doggy → Kittens → Panthera leo → Sello Kitsune.
- Desbloqueo de avatares, Chasis Cara A/Cara B, Pira, Reinicios, Deshielo, Jaula, Reclusión y registro.
- Guardado automático en el almacenamiento local del navegador.

## Publicar con GitHub Pages
1. Abre Settings → Pages en el repositorio.
2. En Build and deployment, elige Deploy from a branch.
3. Selecciona main y la carpeta /(root), y guarda.
4. Cuando se complete el despliegue, abre https://darkcry10.github.io/altar-de-las-bestias/.

## Controles
- Selecciona una carta de tu mano y pulsa Jugar carta.
- Usa Pasar a Choque para entregar la respuesta a J2.
- En modo dos jugadores, J2 selecciona un molde y opcionalmente un modificador.
- Espera en el Espejo cambia una carta de la mano por otra.
- Apagar el Llanto envía dos cartas a Pira y activa Cara B.
- Reconciliar puede evitar el Doble Colapso si está pendiente y se pagan dos cartas.

## Arte y procedencia
La carpeta de Dropbox altar-github/cards/ contiene 16 archivos de máscaras, 28 de moldes y 14 extras. assets.js referencia las vistas previas de esos originales; no duplica ni mueve los archivos maestros. Mantén la carpeta compartida accesible para que las imágenes carguen.

Si Dropbox deja de servir una vista previa, sustituye la URL correspondiente en assets.js por una ruta local ./cards/... y añade la imagen al repositorio.

## Alcance y notas
Esta es una implementación digital de prueba local, no un motor multijugador por internet. Automatiza las reglas principales del Manual Homologado v2.0; los eventos raros o simultáneos deben verificarse en el registro y contra el manual físico. No modifica el bestiario ni los documentos maestros.

- Reglas: El Altar de las Bestias — Manual Oficial Homologado v2.0.
- Canon: El bestiario de DCX (Therian Collection Part 2).
- Identidad visual y materiales: carpeta Dropbox altar-github.