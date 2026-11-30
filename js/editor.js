/**
 * EditorEnVivo
 * Crea un editor con pestañas (HTML, CSS y JS), un iframe con el resultado
 * y una pequeña consola donde aparecen los console.log y los errores.
 * jQuery se carga automáticamente dentro del resultado.
 */

const URL_JQUERY = 'https://code.jquery.com/jquery-3.7.1.min.js';

const PESTANAS = [
  { clave: 'html', etiqueta: 'HTML' },
  { clave: 'css', etiqueta: 'CSS' },
  { clave: 'js', etiqueta: 'JS (jQuery)' },
];

const ESTILO_BASE = `
  body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; margin: 0; padding: 1rem; color: #131b28; line-height: 1.5; }
  button { font: inherit; padding: .35rem .85rem; border-radius: .4rem; border: 1px solid #0769ad; background: #fff; color: #0769ad; cursor: pointer; }
  button:hover { background: #e8f5fd; }
  input, select, textarea { font: inherit; padding: .3rem .5rem; border: 1px solid #9bb7d0; border-radius: .3rem; }
`;

/* Colores de cada tipo de mensaje en la consola */
const COLORES_CONSOLA = {
  warn: 'bg-amber-50 text-amber-900',
  error: 'bg-red-50 text-red-800',
};

let contadorEditores = 0;

/**
 * Esta función NO se ejecuta en la página principal: se convierte en texto
 * y se inyecta dentro del iframe para enviar la consola al editor.
 */
function puenteConsola() {
  function describir(valor) {
    if (valor === undefined) return 'undefined';
    if (valor === null) return 'null';
    if (window.jQuery && valor instanceof window.jQuery) {
      return 'jQuery { ' + valor.length + ' elemento(s) }';
    }
    if (valor instanceof Element) {
      const id = valor.id ? '#' + valor.id : '';
      const clases = typeof valor.className === 'string' && valor.className.trim()
        ? '.' + valor.className.trim().split(/\s+/).join('.')
        : '';
      return '<' + valor.tagName.toLowerCase() + id + clases + '>';
    }
    if (typeof valor === 'object') {
      try {
        return JSON.stringify(valor, null, 2);
      } catch (error) {
        return String(valor);
      }
    }
    return String(valor);
  }

  function enviar(tipo, argumentos) {
    const texto = Array.prototype.map.call(argumentos, describir).join(' ');
    parent.postMessage({ origen: 'editor-en-vivo', tipo: tipo, texto: texto }, '*');
  }

  ['log', 'info', 'warn', 'error'].forEach(function (tipo) {
    const original = console[tipo];
    console[tipo] = function () {
      enviar(tipo, arguments);
      original.apply(console, arguments);
    };
  });

  window.addEventListener('error', function (evento) {
    enviar('error', [evento.message]);
  });
}

class EditorEnVivo {
  static activos = new Set();

  /** Se llama al cambiar de página para olvidar los editores anteriores. */
  static olvidarTodos() {
    EditorEnVivo.activos.clear();
  }

  static normalizar(codigo = {}) {
    return {
      html: quitarSangria(codigo.html ?? ''),
      css: quitarSangria(codigo.css ?? ''),
      js: quitarSangria(codigo.js ?? ''),
    };
  }

  constructor(contenedor, codigo, opciones = {}) {
    this.contenedor = contenedor;
    this.codigoInicial = EditorEnVivo.normalizar(codigo);
    this.titulo = opciones.titulo ?? 'Pruébalo';
    this.claveGuardado = opciones.claveGuardado ?? null;
    this.escapePulsado = false;

    this.construir();
    this.cargarCodigo(this.leerGuardado() ?? this.codigoInicial, { guardar: false });
    this.mostrarPestana(this.codigoInicial.js ? 'js' : 'html');
    EditorEnVivo.activos.add(this);
  }

  construir() {
    const id = `editor-${++contadorEditores}`;
    this.contenedor.className = 'my-5 overflow-hidden rounded-lg border border-jq-borde';
    this.contenedor.innerHTML = `
      <div class="flex flex-wrap items-center gap-2 border-b border-jq-borde bg-jq-hielo px-3 py-2">
        <span class="mr-2 text-sm font-semibold text-jq-azul">${escaparHtml(this.titulo)}</span>
        <div class="flex gap-1" role="tablist" aria-label="Lenguaje del código">
          ${PESTANAS.map(({ clave, etiqueta }) => `
            <button type="button" role="tab" id="${id}-tab-${clave}" aria-controls="${id}-panel-${clave}" data-pestana="${clave}"
              class="rounded px-2.5 py-1 text-sm font-medium text-jq-marino hover:bg-white aria-selected:bg-jq-azul aria-selected:text-white">${etiqueta}</button>`).join('')}
        </div>
        <div class="ml-auto flex gap-2">
          <button type="button" class="boton boton-principal" data-accion="ejecutar" title="Atajo: Ctrl + Enter">▶ Ejecutar</button>
          <button type="button" class="boton boton-secundario" data-accion="restablecer">↺ Restablecer</button>
        </div>
      </div>
      <div class="grid md:grid-cols-2">
        <div class="flex min-w-0">
          ${PESTANAS.map(({ clave, etiqueta }) => `
            <div role="tabpanel" class="flex flex-1" id="${id}-panel-${clave}" aria-labelledby="${id}-tab-${clave}">
              <textarea data-codigo="${clave}" aria-label="Código ${etiqueta}"
                spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"
                class="editor-area min-h-72 w-full flex-1 resize-y bg-jq-marino p-4 font-mono text-sm leading-6 text-white [tab-size:2] focus-visible:-outline-offset-2"></textarea>
            </div>`).join('')}
        </div>
        <div class="flex min-w-0 flex-col border-t border-jq-borde md:border-t-0 md:border-l">
          <iframe title="Resultado: ${escaparHtml(this.titulo)}" sandbox="allow-scripts allow-modals allow-forms"
            class="min-h-56 w-full flex-1 bg-white"></iframe>
          <div class="border-t border-jq-borde font-mono text-xs">
            <div class="flex items-center justify-between bg-jq-hielo px-3 py-1 font-semibold">
              <span>Consola</span>
              <button type="button" data-accion="limpiar-consola" class="text-jq-azul hover:underline">Limpiar</button>
            </div>
            <ol aria-live="polite" class="consola max-h-32 overflow-y-auto empty:before:block empty:before:px-3 empty:before:py-1 empty:before:text-slate-500 empty:before:content-['Aquí_aparecerán_tus_console.log()']"></ol>
          </div>
        </div>
      </div>`;

    this.areas = {};
    this.contenedor.querySelectorAll('[data-codigo]').forEach((area) => {
      this.areas[area.dataset.codigo] = area;
    });
    this.botonesPestana = [...this.contenedor.querySelectorAll('[data-pestana]')];
    this.iframe = this.contenedor.querySelector('iframe');
    this.lineasConsola = this.contenedor.querySelector('.consola');

    this.contenedor.addEventListener('click', (evento) => this.gestionarClic(evento));
    this.contenedor.addEventListener('keydown', (evento) => this.gestionarTeclado(evento));
  }

  gestionarClic(evento) {
    const pestana = evento.target.closest('[data-pestana]');
    const accion = evento.target.closest('[data-accion]')?.dataset.accion;

    if (pestana) this.mostrarPestana(pestana.dataset.pestana);
    if (accion === 'ejecutar') this.ejecutar();
    if (accion === 'restablecer') this.restablecer();
    if (accion === 'limpiar-consola') this.limpiarConsola();
  }

  gestionarTeclado(evento) {
    const esArea = evento.target.matches('.editor-area');
    const esPestana = evento.target.matches('[data-pestana]');

    if ((evento.ctrlKey || evento.metaKey) && evento.key === 'Enter') {
      evento.preventDefault();
      this.ejecutar();
      return;
    }
    if (esArea) this.gestionarTabulador(evento);
    if (esPestana) this.moverEntrePestanas(evento);
  }

  /** Tab escribe dos espacios. Para salir del editor: Esc y después Tab. */
  gestionarTabulador(evento) {
    if (evento.key === 'Escape') {
      this.escapePulsado = true;
      return;
    }
    if (evento.key === 'Tab' && !this.escapePulsado && !evento.shiftKey) {
      evento.preventDefault();
      evento.target.setRangeText('  ', evento.target.selectionStart, evento.target.selectionEnd, 'end');
    }
    this.escapePulsado = false;
  }

  moverEntrePestanas(evento) {
    const indiceActual = this.botonesPestana.indexOf(evento.target);
    const desplazamientos = { ArrowRight: 1, ArrowLeft: -1 };
    const desplazamiento = desplazamientos[evento.key];
    if (!desplazamiento) return;

    const total = this.botonesPestana.length;
    const siguiente = this.botonesPestana[(indiceActual + desplazamiento + total) % total];
    this.mostrarPestana(siguiente.dataset.pestana);
    siguiente.focus();
  }

  mostrarPestana(clave) {
    this.botonesPestana.forEach((boton) => {
      const activa = boton.dataset.pestana === clave;
      boton.setAttribute('aria-selected', String(activa));
      boton.tabIndex = activa ? 0 : -1;
    });
    Object.entries(this.areas).forEach(([claveArea, area]) => {
      area.parentElement.hidden = claveArea !== clave;
    });
  }

  leerCodigo() {
    return {
      html: this.areas.html.value,
      css: this.areas.css.value,
      js: this.areas.js.value,
    };
  }

  /** Carga código nuevo (por ejemplo, la solución de un reto) y lo ejecuta. */
  cargarCodigo(codigo, { guardar = true } = {}) {
    const normalizado = EditorEnVivo.normalizar(codigo);
    Object.entries(this.areas).forEach(([clave, area]) => {
      area.value = normalizado[clave];
    });
    this.ejecutar({ guardar });
  }

  restablecer() {
    this.cargarCodigo(this.codigoInicial);
  }

  ejecutar({ guardar = true } = {}) {
    this.limpiarConsola();
    this.iframe.srcdoc = this.crearDocumento(this.leerCodigo());
    if (guardar) this.guardar();
  }

  crearDocumento({ html, css, js }) {
    const jsSeguro = js.replace(/<\/script/gi, '<\\/script');
    const avisoSinJquery = "if (!window.jQuery) { console.error('No se ha podido cargar jQuery. Revisa tu conexión a Internet.'); }";

    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <style>${ESTILO_BASE}${css}</style>
  <script>(${puenteConsola.toString()})();<\/script>
  <script src="${URL_JQUERY}"><\/script>
  <script>${avisoSinJquery}<\/script>
</head>
<body>
${html}
<script>${jsSeguro}<\/script>
</body>
</html>`;
  }

  escribirEnConsola({ tipo, texto }) {
    const linea = document.createElement('li');
    linea.className = `border-b border-jq-hielo px-3 py-1 whitespace-pre-wrap break-words ${COLORES_CONSOLA[tipo] ?? ''}`;
    linea.textContent = texto;
    this.lineasConsola.append(linea);
    this.lineasConsola.scrollTop = this.lineasConsola.scrollHeight;
  }

  limpiarConsola() {
    this.lineasConsola.replaceChildren();
  }

  guardar() {
    if (!this.claveGuardado) return;
    try {
      localStorage.setItem(this.claveGuardado, JSON.stringify(this.leerCodigo()));
    } catch (error) {
      // Si el navegador no permite guardar, simplemente no se guarda.
    }
  }

  leerGuardado() {
    if (!this.claveGuardado) return null;
    try {
      return JSON.parse(localStorage.getItem(this.claveGuardado));
    } catch (error) {
      return null;
    }
  }
}

/* Un único receptor de mensajes: busca qué editor ha enviado cada línea de consola. */
window.addEventListener('message', (evento) => {
  if (evento.data?.origen !== 'editor-en-vivo') return;

  for (const editor of EditorEnVivo.activos) {
    if (evento.source === editor.iframe.contentWindow) {
      editor.escribirEnConsola(evento.data);
      return;
    }
  }
});
