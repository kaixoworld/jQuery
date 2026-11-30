/**
 * App principal: menú, rutas (#/inicio, #/leccion/id, #/chuleta, #/patio)
 * y progreso guardado en el navegador.
 */

const CLAVE_PROGRESO = 'apuntes-jquery:completadas';
const CLAVE_PATIO = 'apuntes-jquery:patio';

const contenido = document.getElementById('contenido');
const listaLecciones = document.getElementById('lista-lecciones');
const botonMenu = document.getElementById('boton-menu');
const menu = document.getElementById('menu-lecciones');

/* ---------- Progreso ---------- */

const progreso = {
  leer() {
    try {
      return new Set(JSON.parse(localStorage.getItem(CLAVE_PROGRESO)) ?? []);
    } catch (error) {
      return new Set();
    }
  },

  guardar(completadas) {
    try {
      localStorage.setItem(CLAVE_PROGRESO, JSON.stringify([...completadas]));
    } catch (error) {
      // Sin almacenamiento disponible: el progreso no se guarda.
    }
  },

  alternar(idLeccion) {
    const completadas = this.leer();
    if (completadas.has(idLeccion)) {
      completadas.delete(idLeccion);
    } else {
      completadas.add(idLeccion);
    }
    this.guardar(completadas);
    return completadas.has(idLeccion);
  },
};

function actualizarProgreso() {
  const completadas = progreso.leer();
  const total = LECCIONES.length;
  const hechas = LECCIONES.filter((leccion) => completadas.has(leccion.id)).length;

  document.getElementById('texto-progreso').textContent = `${hechas} de ${total} lecciones completadas`;
  document.getElementById('barra-progreso').style.width = `${(hechas / total) * 100}%`;
}

/* ---------- Menú ---------- */

function pintarMenu() {
  const completadas = progreso.leer();

  listaLecciones.innerHTML = LECCIONES.map((leccion, indice) => {
    const completada = completadas.has(leccion.id);
    return `
      <li>
        <a href="#/leccion/${leccion.id}" data-ruta="leccion/${leccion.id}" class="enlace-menu">
          <span class="w-5 shrink-0 text-right font-mono text-xs" aria-hidden="true">${completada ? '✓' : indice + 1}</span>
          <span>${leccion.titulo}</span>
          ${completada ? '<span class="sr-only">(completada)</span>' : ''}
        </a>
      </li>`;
  }).join('');
}

function marcarEnlaceActivo(ruta) {
  menu.querySelectorAll('a[data-ruta]').forEach((enlace) => {
    if (enlace.dataset.ruta === ruta) {
      enlace.setAttribute('aria-current', 'page');
    } else {
      enlace.removeAttribute('aria-current');
    }
  });
}

/** En pantallas pequeñas el menú se muestra u oculta con el botón «Menú». */
function abrirMenu(abierto) {
  menu.classList.toggle('hidden', !abierto);
  botonMenu.setAttribute('aria-expanded', String(abierto));
}

botonMenu.addEventListener('click', () => {
  abrirMenu(menu.classList.contains('hidden'));
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && !menu.classList.contains('hidden')) {
    abrirMenu(false);
    botonMenu.focus();
  }
});

/* ---------- Piezas comunes ---------- */

function pintarCabecera(etiqueta, titulo, resumen) {
  return `
    <header class="mb-8 border-b border-jq-borde pb-5">
      <p class="text-sm font-semibold uppercase tracking-wide text-jq-azul">${etiqueta}</p>
      <h1 class="mt-1 text-3xl font-bold sm:text-4xl">${titulo}</h1>
      <p class="mt-2 text-lg text-slate-600">${resumen}</p>
    </header>`;
}

/* ---------- Páginas ---------- */

function pintarInicio() {
  const completadas = progreso.leer();

  contenido.innerHTML = `
    <div class="mx-auto max-w-5xl">
      <section class="mb-12">
        <p class="text-sm font-semibold uppercase tracking-wide text-jq-azul">2.º DAW · Desarrollo web en entorno cliente</p>
        <h1 class="mt-2 text-4xl font-bold sm:text-5xl">Aprende jQuery desde cero</h1>
        <p class="mt-4 max-w-2xl text-lg text-slate-600">Explicaciones cortas, ejemplos que puedes modificar en vivo y un reto al final de cada lección. Ve a tu ritmo: tu progreso se guarda en este navegador.</p>
        <a class="boton boton-principal mt-6 px-5 py-2.5 text-base" href="#/leccion/${LECCIONES[0].id}">Empezar la primera lección →</a>
      </section>

      <section class="mb-12" aria-labelledby="titulo-como">
        <h2 id="titulo-como" class="mb-4 text-2xl font-bold">Cómo usar estos apuntes</h2>
        <div class="explicacion">
          <ol>
            <li><strong>Lee</strong> la explicación de cada apartado.</li>
            <li><strong>Prueba</strong> el ejemplo: cambia el código y pulsa <kbd>▶ Ejecutar</kbd> (o <kbd>Ctrl</kbd> + <kbd>Enter</kbd>).</li>
            <li><strong>Mira la consola</strong> bajo el resultado: ahí aparecen los <code>console.log</code> y los errores.</li>
            <li><strong>Resuelve el reto</strong> y, si te atascas, consulta la pista o la solución.</li>
            <li><strong>Marca la lección</strong> como completada para seguir tu progreso.</li>
          </ol>
          <p class="aviso">Dentro del editor, la tecla <kbd>Tab</kbd> escribe espacios. Para salir del editor con el teclado, pulsa <kbd>Esc</kbd> y después <kbd>Tab</kbd>.</p>
        </div>
      </section>

      <section aria-labelledby="titulo-temario">
        <h2 id="titulo-temario" class="mb-4 text-2xl font-bold">Temario</h2>
        <ol class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          ${LECCIONES.map((leccion, indice) => `
            <li>
              <a href="#/leccion/${leccion.id}" class="block h-full rounded-lg border border-jq-borde p-4 text-jq-marino no-underline hover:border-jq-azul hover:no-underline">
                <span class="font-mono text-sm text-jq-azul">${completadas.has(leccion.id) ? '✓ Completada' : `Lección ${indice + 1}`}</span>
                <span class="mt-1 block font-semibold">${leccion.titulo}</span>
                <span class="mt-1 block text-sm text-slate-600">${leccion.resumen}</span>
              </a>
            </li>`).join('')}
        </ol>
      </section>
    </div>`;

  document.title = 'Apuntes interactivos de jQuery · DAW';
  return 'inicio';
}

function pintarSeccion(seccion, indice) {
  return `
    <section class="mb-10">
      <h2 class="mb-3 text-2xl font-bold text-jq-oscuro">${seccion.titulo}</h2>
      <div class="explicacion">${quitarSangria(seccion.texto)}</div>
      ${seccion.ejemplo ? `<div data-ejemplo="${indice}"></div>` : ''}
    </section>`;
}

function pintarNavegacionLeccion(indice) {
  const anterior = LECCIONES[indice - 1];
  const siguiente = LECCIONES[indice + 1];
  const completada = progreso.leer().has(LECCIONES[indice].id);

  return `
    <nav class="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-jq-borde pt-6" aria-label="Navegación entre lecciones">
      ${anterior ? `<a class="boton boton-secundario" href="#/leccion/${anterior.id}">← Anterior</a>` : '<span></span>'}
      <button type="button" id="completar" aria-pressed="${completada}"
        class="boton boton-secundario aria-pressed:bg-jq-azul aria-pressed:text-white">
        ${completada ? '✓ Completada' : 'Marcar como completada'}
      </button>
      ${siguiente ? `<a class="boton boton-principal" href="#/leccion/${siguiente.id}">Siguiente →</a>` : '<a class="boton boton-principal" href="#/chuleta">Ver la chuleta →</a>'}
    </nav>`;
}

function pintarLeccion(idLeccion) {
  const indice = LECCIONES.findIndex((leccion) => leccion.id === idLeccion);
  if (indice === -1) return pintarInicio();

  const leccion = LECCIONES[indice];

  contenido.innerHTML = `
    <article class="mx-auto max-w-5xl">
      ${pintarCabecera(`Lección ${indice + 1} de ${LECCIONES.length}`, leccion.titulo, leccion.resumen)}

      ${leccion.secciones.map(pintarSeccion).join('')}

      <section class="mt-12 rounded-lg border-2 border-jq-azul p-5 sm:p-6" aria-labelledby="titulo-reto">
        <h2 id="titulo-reto" class="mb-3 text-2xl font-bold text-jq-oscuro">Reto</h2>
        <div class="explicacion">${quitarSangria(leccion.reto.enunciado)}</div>
        <details class="mt-4 bg-jq-hielo px-4 py-2">
          <summary class="cursor-pointer font-semibold">Ver una pista</summary>
          <p class="mt-2">${escaparHtml(leccion.reto.pista)}</p>
        </details>
        <div data-reto></div>
        <button type="button" id="ver-solucion" aria-pressed="false" class="boton boton-secundario">Ver la solución</button>
      </section>

      ${pintarNavegacionLeccion(indice)}
    </article>`;

  crearEditoresLeccion(leccion);
  activarBotonCompletar(leccion.id);
  document.title = `${leccion.titulo} · Apuntes de jQuery`;
  return `leccion/${leccion.id}`;
}

function crearEditoresLeccion(leccion) {
  contenido.querySelectorAll('[data-ejemplo]').forEach((hueco) => {
    const seccion = leccion.secciones[Number(hueco.dataset.ejemplo)];
    new EditorEnVivo(hueco, seccion.ejemplo, { titulo: 'Ejemplo' });
  });

  const editorReto = new EditorEnVivo(contenido.querySelector('[data-reto]'), leccion.reto.inicial, {
    titulo: 'Tu solución',
    claveGuardado: `apuntes-jquery:reto:${leccion.id}`,
  });

  activarBotonSolucion(editorReto, leccion.reto.solucion);
}

/** Alterna entre el código de la persona y la solución, sin perder lo que había escrito. */
function activarBotonSolucion(editor, solucion) {
  const boton = document.getElementById('ver-solucion');
  let codigoPropio = null;

  boton.addEventListener('click', () => {
    const mostrandoSolucion = codigoPropio !== null;

    if (mostrandoSolucion) {
      editor.cargarCodigo(codigoPropio);
      codigoPropio = null;
      boton.textContent = 'Ver la solución';
    } else {
      codigoPropio = editor.leerCodigo();
      editor.cargarCodigo(solucion, { guardar: false }); // no sobrescribe tu código guardado
      boton.textContent = 'Volver a mi código';
    }
    boton.setAttribute('aria-pressed', String(!mostrandoSolucion));
  });
}

function activarBotonCompletar(idLeccion) {
  const boton = document.getElementById('completar');

  boton.addEventListener('click', () => {
    const completada = progreso.alternar(idLeccion);
    boton.setAttribute('aria-pressed', String(completada));
    boton.textContent = completada ? '✓ Completada' : 'Marcar como completada';
    pintarMenu();
    marcarEnlaceActivo(`leccion/${idLeccion}`);
    actualizarProgreso();
  });
}

function pintarChuleta() {
  contenido.innerHTML = `
    <article class="mx-auto max-w-5xl">
      ${pintarCabecera('Recurso', 'Chuleta de jQuery', 'Los métodos más usados, de un vistazo. Para la lista completa, consulta la <a href="https://oscarotero.com/jquery/" target="_blank" rel="noopener">chuleta de Óscar Otero</a> o la <a href="https://api.jquery.com/" target="_blank" rel="noopener">documentación oficial</a>.')}
      <div class="grid items-start gap-x-6 xl:grid-cols-2">
        ${CHULETA.map(({ grupo, filas }) => `
          <table class="tabla">
            <caption>${grupo}</caption>
            <tbody>
              ${filas.map(([codigo, descripcion]) => `
                <tr><td class="w-1/2"><code>${escaparHtml(codigo)}</code></td><td>${descripcion}</td></tr>`).join('')}
            </tbody>
          </table>`).join('')}
      </div>
    </article>`;

  document.title = 'Chuleta · Apuntes de jQuery';
  return 'chuleta';
}

function pintarPatio() {
  contenido.innerHTML = `
    <article class="mx-auto max-w-6xl">
      ${pintarCabecera('Recurso', 'Patio de juegos', 'Un editor libre para experimentar. Lo que escribas se guarda en este navegador cada vez que pulses Ejecutar.')}
      <div data-patio></div>
    </article>`;

  new EditorEnVivo(contenido.querySelector('[data-patio]'), {
    html: `
      <h1>¡Hola!</h1>
      <button id="boton">Púlsame</button>`,
    css: `h1 { color: #0769ad; }`,
    js: `
      $(function () {
        $('#boton').on('click', function () {
          $('h1').text('¡Has pulsado el botón!').hide().fadeIn();
        });
      });`,
  }, { titulo: 'Patio de juegos', claveGuardado: CLAVE_PATIO });

  document.title = 'Patio de juegos · Apuntes de jQuery';
  return 'patio';
}

/* ---------- Rutas ---------- */

const PAGINAS = {
  inicio: pintarInicio,
  chuleta: pintarChuleta,
  patio: pintarPatio,
};

function navegar() {
  const hash = location.hash;
  const esRuta = hash === '' || hash.startsWith('#/');
  if (!esRuta) return; // por ejemplo, el enlace «Saltar al contenido»

  const [pagina, idLeccion] = hash.replace('#/', '').split('/');
  EditorEnVivo.olvidarTodos();

  const rutaActiva = pagina === 'leccion'
    ? pintarLeccion(idLeccion)
    : (PAGINAS[pagina] ?? pintarInicio)();

  marcarEnlaceActivo(rutaActiva);
  abrirMenu(false);
  window.scrollTo(0, 0);
  if (hash !== '') contenido.focus({ preventScroll: true });
}

window.addEventListener('hashchange', navegar);

pintarMenu();
actualizarProgreso();
navegar();
