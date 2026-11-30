/**
 * Funciones de ayuda que usan el resto de archivos.
 */

/** Convierte los caracteres especiales para poder mostrar código como texto. */
function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Quita la sangría común de un texto escrito dentro de una plantilla. */
function quitarSangria(texto = '') {
  const lineas = texto.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  const sangrias = lineas
    .filter((linea) => linea.trim() !== '')
    .map((linea) => linea.match(/^ */)[0].length);
  const sangriaMinima = sangrias.length > 0 ? Math.min(...sangrias) : 0;

  return lineas.map((linea) => linea.slice(sangriaMinima)).join('\n');
}

/** Devuelve un bloque <pre><code> listo para insertar en la explicación. */
function bloqueCodigo(texto) {
  return `<pre class="bloque-codigo"><code>${escaparHtml(quitarSangria(texto))}</code></pre>`;
}
