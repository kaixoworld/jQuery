/**
 * CONTENIDO DE LAS LECCIONES
 * ---------------------------------------------------------------
 * Cada lección es un objeto con:
 *   id        → texto corto para la URL (sin espacios ni tildes)
 *   titulo    → título de la lección
 *   resumen   → una frase que explica qué se aprende
 *   secciones → lista de { titulo, texto, ejemplo? }
 *                 · texto: HTML con la explicación
 *                 · ejemplo: { html, css, js } que se abre en el editor
 *   reto      → { enunciado, pista, inicial, solucion }
 *
 * Para añadir una lección nueva, copia un objeto, cámbialo y listo.
 */

const LECCIONES = [
  /* ============================================================ 1 */
  {
    id: 'que-es-jquery',
    titulo: '¿Qué es jQuery?',
    resumen: 'Conoce la librería, cómo se carga en una página y por qué el símbolo $ es tan importante.',
    secciones: [
      {
        titulo: 'Una librería para escribir menos',
        texto: `
          <p><strong>jQuery</strong> es una <em>librería</em> de JavaScript: un archivo con muchas funciones ya preparadas que nos ahorran trabajo. Su lema es <q>write less, do more</q> (escribe menos, haz más).</p>
          <p>Con jQuery resulta más sencillo:</p>
          <ul>
            <li>Seleccionar elementos del DOM.</li>
            <li>Cambiar su contenido, sus estilos o sus atributos.</li>
            <li>Reaccionar a eventos (clics, teclas, envíos de formularios…).</li>
            <li>Crear efectos y animaciones.</li>
            <li>Hacer peticiones AJAX.</li>
          </ul>
          <p>Hoy JavaScript moderno puede hacer casi todo esto sin librerías, pero jQuery sigue presente en muchísimas webs (WordPress, por ejemplo, la incluye), así que conviene saber leerla y usarla.</p>
          <table class="tabla">
            <caption>Comparación: JavaScript puro frente a jQuery</caption>
            <thead><tr><th scope="col">Tarea</th><th scope="col">JavaScript puro</th><th scope="col">jQuery</th></tr></thead>
            <tbody>
              <tr><td>Seleccionar</td><td><code>document.querySelectorAll('.nota')</code></td><td><code>$('.nota')</code></td></tr>
              <tr><td>Cambiar texto</td><td><code>titulo.textContent = 'Hola'</code></td><td><code>$('#titulo').text('Hola')</code></td></tr>
              <tr><td>Añadir clase a todos</td><td><code>lista.forEach(el => el.classList.add('activo'))</code></td><td><code>$('li').addClass('activo')</code></td></tr>
              <tr><td>Escuchar un clic</td><td><code>boton.addEventListener('click', fn)</code></td><td><code>$('#boton').on('click', fn)</code></td></tr>
            </tbody>
          </table>
          <p>Pulsa <strong>▶ Ejecutar</strong> en el editor para ver el resultado. Puedes cambiar el código todas las veces que quieras y volver al original con <strong>↺ Restablecer</strong>.</p>`,
        ejemplo: {
          html: `
            <h1 id="titulo">Mis apuntes</h1>
            <p class="nota">Primera nota</p>
            <p class="nota">Segunda nota</p>
            <p class="nota">Tercera nota</p>`,
          js: `
            // Versión con JavaScript puro (vanilla)
            const notas = document.querySelectorAll('.nota');
            notas.forEach(function (nota) {
              nota.style.color = '#0769ad';
            });

            // La misma idea con jQuery: ¡una sola línea!
            $('.nota').css('font-weight', 'bold');

            console.log('Hay ' + $('.nota').length + ' notas en la página');`,
        },
      },
      {
        titulo: 'Cómo cargar jQuery en tu página',
        texto: `
          <p>jQuery es un archivo <code>.js</code>. Para usarlo hay que enlazarlo <strong>antes</strong> de nuestro propio código. Tenemos dos opciones:</p>
          <ol>
            <li><strong>Desde Internet (CDN)</strong>: enlazamos el archivo que ya está publicado en un servidor.</li>
            <li><strong>Descargado</strong>: guardamos el archivo en una carpeta del proyecto y lo enlazamos con una ruta.</li>
          </ol>
          ${bloqueCodigo(`
            <!-- Opción 1: desde un CDN -->
            <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

            <!-- Opción 2: archivo descargado en la carpeta js/ -->
            <script src="js/jquery-3.7.1.min.js"></script>

            <!-- Después, siempre, nuestro código -->
            <script src="js/main.js"></script>
          `)}
          <p class="aviso">En los editores de estos apuntes <strong>jQuery ya está cargado</strong> (versión 3.7.1). Solo tienes que escribir tu código en la pestaña <em>JS</em>.</p>`,
      },
      {
        titulo: '$ y jQuery son lo mismo',
        texto: `
          <p>Todo en jQuery empieza por la función <code>jQuery()</code>. Como es un nombre largo, existe un <strong>alias</strong> más corto: <code>$()</code>. Las dos hacen exactamente lo mismo.</p>
          <p>Si en una página se mezclan varias librerías que también usan <code>$</code>, es más seguro escribir <code>jQuery()</code> para evitar conflictos.</p>`,
        ejemplo: {
          html: `<p>Mira la consola 👇</p>`,
          js: `
            console.log($ === jQuery);          // true: son la misma función
            console.log('Versión: ' + $.fn.jquery);

            // Estas dos líneas hacen lo mismo
            jQuery('p').css('color', '#0769ad');
            $('p').css('font-size', '1.5rem');`,
        },
      },
    ],
    reto: {
      enunciado: `
        <p>Usando jQuery:</p>
        <ol>
          <li>Cambia el texto del título <code>#titulo</code> por <q>¡Hola, jQuery!</q> (usa <code>.text()</code>).</li>
          <li>Pon en color azul todos los párrafos con clase <code>.nota</code>.</li>
          <li>Muestra en la consola la versión de jQuery.</li>
        </ol>`,
      pista: 'Para cambiar el texto: $("#titulo").text("nuevo texto"). La versión está en $.fn.jquery.',
      inicial: {
        html: `
          <h1 id="titulo">Título original</h1>
          <p class="nota">Nota 1</p>
          <p class="nota">Nota 2</p>`,
        js: `// Escribe aquí tu código`,
      },
      solucion: {
        html: `
          <h1 id="titulo">Título original</h1>
          <p class="nota">Nota 1</p>
          <p class="nota">Nota 2</p>`,
        js: `
          $('#titulo').text('¡Hola, jQuery!');
          $('.nota').css('color', 'blue');
          console.log($.fn.jquery);`,
      },
    },
  },

  /* ============================================================ 2 */
  {
    id: 'ready-y-funcion-dolar',
    titulo: '$(document).ready() y la función $()',
    resumen: 'Aprende a esperar a que la página esté lista y descubre qué puede recibir la función $().',
    secciones: [
      {
        titulo: 'Esperar a que el DOM esté listo',
        texto: `
          <p>Si nuestro código intenta usar un elemento <strong>antes</strong> de que el navegador lo haya creado, no lo encontrará. Por eso jQuery tiene el evento <code>ready</code>: se ejecuta cuando el <strong>árbol DOM</strong> está completo.</p>
          <p>No es lo mismo que el evento <code>load</code> (onload): <code>ready</code> no espera a que se descarguen las imágenes, vídeos u otros archivos. Por eso es más rápido.</p>
          ${bloqueCodigo(`
            // Forma larga
            $(document).ready(function () {
              // Aquí va nuestro código
            });

            // Forma corta (hace lo mismo)
            $(function () {
              // Aquí va nuestro código
            });
          `)}
          <p>A partir de ahora escribiremos casi siempre nuestro código dentro de <code>$(function () { ... })</code>.</p>`,
        ejemplo: {
          html: `<p id="mensaje">Esperando…</p>`,
          js: `
            $(document).ready(function () {
              console.log('ready: el DOM está listo');
              $('#mensaje').text('¡El DOM está listo!');
            });

            // load espera también a imágenes, vídeos, etc.
            // Esta página es tan pequeña que los dos ocurren casi a la vez,
            // pero en una web con muchas imágenes ready se ejecuta bastante antes.
            $(window).on('load', function () {
              console.log('load: todo cargado (imágenes incluidas)');
            });`,
        },
      },
      {
        titulo: '¿Qué puede recibir $()?',
        texto: `
          <p>La función <code>$()</code> construye un <strong>objeto jQuery</strong>. Puede crearlo a partir de:</p>
          <ul>
            <li><strong>Un selector CSS</strong>: <code>$('p')</code>, <code>$('#menu')</code>, <code>$('.activo')</code>.</li>
            <li><strong>Un objeto del DOM</strong>: <code>$(document)</code>, <code>$(this)</code>, <code>$(elemento)</code>.</li>
            <li><strong>Un texto con HTML</strong>: <code>$('&lt;li&gt;Nuevo&lt;/li&gt;')</code> crea un elemento nuevo.</li>
            <li><strong>Otro objeto jQuery</strong>: <code>$(otroObjeto)</code> crea una copia de la colección.</li>
          </ul>`,
        ejemplo: {
          html: `
            <h2 id="titulo">Lista de la compra</h2>
            <ul id="lista">
              <li>Pan</li>
              <li>Leche</li>
            </ul>`,
          js: `
            $(function () {
              // 1. Un selector
              const elementos = $('li');
              console.log('Hay ' + elementos.length + ' elementos');

              // 2. Un objeto del DOM
              const titulo = document.getElementById('titulo');
              $(titulo).css('color', '#0769ad');

              // 3. Un texto con HTML: crea un elemento nuevo
              const nuevo = $('<li>Fruta (creado con jQuery)</li>');
              $('#lista').append(nuevo);

              // 4. Otro objeto jQuery
              const copia = $(elementos);
              console.log('La copia tiene ' + copia.length + ' elementos');
            });`,
        },
      },
      {
        titulo: 'El objeto jQuery es una colección',
        texto: `
          <p>Un objeto jQuery funciona como una <strong>lista de elementos</strong>. Tiene la propiedad <code>length</code> para saber cuántos hay.</p>
          <p>Lo más cómodo: cuando aplicas un método, jQuery lo aplica <strong>a todos</strong> los elementos a la vez, sin necesidad de bucles. Y si no encuentra ninguno, <strong>no da error</strong>: simplemente no hace nada.</p>`,
        ejemplo: {
          html: `
            <ul>
              <li>Uno</li>
              <li>Dos</li>
              <li>Tres</li>
            </ul>`,
          js: `
            $(function () {
              $('li').css('color', '#0769ad');           // se aplica a los 3

              console.log($('li').length);              // 3
              console.log($('#no-existe').length);      // 0, pero sin error

              // Para saber si algo existe:
              if ($('#no-existe').length === 0) {
                console.log('No hay ningún elemento con ese id');
              }
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <p>Cuando el DOM esté listo:</p>
        <ol>
          <li>Crea un elemento <code>&lt;li&gt;Elemento nuevo&lt;/li&gt;</code> y añádelo a la lista <code>#tareas</code>.</li>
          <li>Muestra en la consola cuántos <code>li</code> hay ahora.</li>
          <li>Comprueba con <code>length</code> si existe un elemento con clase <code>.importante</code> y muestra un mensaje en la consola.</li>
        </ol>`,
      pista: 'Usa $(function () { ... }). Para crear: $("<li>Elemento nuevo</li>"). Para añadir: $("#tareas").append(...).',
      inicial: {
        html: `
          <ul id="tareas">
            <li>Estudiar selectores</li>
            <li>Practicar eventos</li>
          </ul>`,
        js: `// Escribe aquí tu código`,
      },
      solucion: {
        html: `
          <ul id="tareas">
            <li>Estudiar selectores</li>
            <li>Practicar eventos</li>
          </ul>`,
        js: `
          $(function () {
            $('#tareas').append($('<li>Elemento nuevo</li>'));
            console.log('Hay ' + $('#tareas li').length + ' tareas');

            if ($('.importante').length > 0) {
              console.log('Hay elementos importantes');
            } else {
              console.log('No hay ningún elemento .importante');
            }
          });`,
      },
    },
  },

  /* ============================================================ 3 */
  {
    id: 'selectores-basicos',
    titulo: 'Selectores básicos y múltiples',
    resumen: 'Selecciona elementos por etiqueta, id, clase, atributos y combínalos como en CSS.',
    secciones: [
      {
        titulo: 'Selectores básicos: etiqueta, id y clase',
        texto: `
          <p>¡Buenas noticias! Los selectores de jQuery son los <strong>mismos que en CSS</strong>. Si sabes CSS, ya sabes seleccionar con jQuery.</p>
          <table class="tabla">
            <caption>Selectores básicos</caption>
            <thead><tr><th scope="col">Selector</th><th scope="col">Qué selecciona</th></tr></thead>
            <tbody>
              <tr><td><code>$('*')</code></td><td>Todos los elementos</td></tr>
              <tr><td><code>$('p')</code></td><td>Todas las etiquetas <code>&lt;p&gt;</code></td></tr>
              <tr><td><code>$('#segundo')</code></td><td>El elemento con <code>id="segundo"</code></td></tr>
              <tr><td><code>$('.rojo')</code></td><td>Los elementos con <code>class="rojo"</code></td></tr>
              <tr><td><code>$('p.rojo')</code></td><td>Los <code>&lt;p&gt;</code> que tienen la clase <code>rojo</code></td></tr>
            </tbody>
          </table>`,
        ejemplo: {
          html: `
            <h2>Selectores básicos</h2>
            <p class="rojo">Párrafo con clase rojo</p>
            <p id="segundo">Párrafo con id segundo</p>
            <p>Párrafo normal</p>
            <div class="rojo">Div con clase rojo</div>`,
          js: `
            $(function () {
              // Todos los elementos de clase "rojo"
              $('.rojo').css('border', '2px solid #0769ad');

              // El elemento de id "segundo"
              $('#segundo').css('background-color', '#d6efff');

              // Todas las etiquetas p
              $('p').css('color', '#131b28');
            });`,
        },
      },
      {
        titulo: 'Selectores múltiples, combinados y :not()',
        texto: `
          <ul>
            <li><code>$('.rojo, h2')</code> → separando con <strong>coma</strong> seleccionamos varios grupos a la vez.</li>
            <li><code>$('p.rojo .negrita')</code> → los <code>.negrita</code> que están <strong>dentro</strong> de un <code>p.rojo</code>.</li>
            <li><code>$('p:not(.rojo)')</code> → los <code>p</code> que <strong>no</strong> tienen la clase <code>rojo</code>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <h2>Combinando selectores</h2>
            <p class="rojo">Un párrafo con una <span class="negrita">palabra</span> destacada.</p>
            <p>Otro párrafo con una <span class="negrita">palabra</span> fuera de .rojo.</p>
            <p class="rojo">Tercer párrafo.</p>`,
          js: `
            $(function () {
              $('.rojo, h2').css('border', '3px solid #0769ad');
              $('p.rojo .negrita').css({ color: '#0769ad', fontWeight: 'bold' });
              $('p:not(.rojo)').css('background-color', '#e8f5fd');
            });`,
        },
      },
      {
        titulo: 'Selectores de atributo',
        texto: `
          <p>También podemos seleccionar según el valor de un <strong>atributo</strong>:</p>
          <ul>
            <li><code>$('[required]')</code> → elementos que tienen el atributo <code>required</code>.</li>
            <li><code>$('input[type="email"]')</code> → inputs cuyo tipo es exactamente <code>email</code>.</li>
            <li><code>$('a[href^="https"]')</code> → enlaces cuyo <code>href</code> <strong>empieza</strong> por <code>https</code>.</li>
            <li><code>$('img[src$=".png"]')</code> → imágenes cuyo <code>src</code> <strong>termina</strong> en <code>.png</code>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <form>
              <p><input type="text" placeholder="Nombre" required></p>
              <p><input type="email" placeholder="Correo"></p>
            </form>
            <p><a href="https://jquery.com">Enlace seguro</a> · <a href="http://ejemplo.com">Enlace no seguro</a></p>`,
          js: `
            $(function () {
              $('[required]').css('border', '2px solid #0769ad');
              $('input[type="email"]').css('background-color', '#e8f5fd');
              $('a[href^="https"]').css('font-weight', 'bold');
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Pon un borde azul a todos los elementos con clase <code>.destacado</code>.</li>
          <li>Cambia el color del texto del elemento <code>#principal</code>.</li>
          <li>Pon un fondo azul claro a todos los <code>p</code> que <strong>no</strong> tengan la clase <code>.nota</code>.</li>
          <li>Pon en negrita los <code>input</code> de tipo <code>email</code>.</li>
        </ol>`,
      pista: 'Recuerda: .clase, #id, :not(.clase) e input[type="email"].',
      inicial: {
        html: `
          <h2 id="principal">Título principal</h2>
          <p class="destacado">Párrafo destacado</p>
          <p class="nota">Una nota</p>
          <p>Un párrafo normal</p>
          <div class="destacado">Div destacado</div>
          <input type="email" value="hola@ejemplo.com">`,
        js: `
          $(function () {
            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <h2 id="principal">Título principal</h2>
          <p class="destacado">Párrafo destacado</p>
          <p class="nota">Una nota</p>
          <p>Un párrafo normal</p>
          <div class="destacado">Div destacado</div>
          <input type="email" value="hola@ejemplo.com">`,
        js: `
          $(function () {
            $('.destacado').css('border', '2px solid #0769ad');
            $('#principal').css('color', '#0769ad');
            $('p:not(.nota)').css('background-color', '#d6efff');
            $('input[type="email"]').css('font-weight', 'bold');
          });`,
      },
    },
  },

  /* ============================================================ 4 */
  {
    id: 'selectores-jerarquicos',
    titulo: 'Selectores jerárquicos',
    resumen: 'Selecciona según la posición en el árbol: descendientes, hijos y hermanos.',
    secciones: [
      {
        titulo: 'Descendientes, hijos y hermanos',
        texto: `
          <p>El DOM es un <strong>árbol</strong>: unos elementos están dentro de otros. Podemos seleccionar según esa relación:</p>
          <table class="tabla">
            <caption>Selectores jerárquicos</caption>
            <thead><tr><th scope="col">Selector</th><th scope="col">Significado</th></tr></thead>
            <tbody>
              <tr><td><code>$('ol.ordenada ul')</code></td><td><strong>Descendientes</strong> (espacio): todos los <code>ul</code> dentro de <code>ol.ordenada</code>, a cualquier profundidad.</td></tr>
              <tr><td><code>$('ul.desordenada &gt; li')</code></td><td><strong>Hijos directos</strong> (<code>&gt;</code>): solo el primer nivel.</td></tr>
              <tr><td><code>$('#primero + li')</code></td><td><strong>Hermano siguiente</strong> (<code>+</code>): solo el <code>li</code> que va justo después.</td></tr>
              <tr><td><code>$('#primero ~ li')</code></td><td><strong>Todos los hermanos siguientes</strong> (<code>~</code>).</td></tr>
            </tbody>
          </table>`,
        ejemplo: {
          html: `
            <ul class="desordenada">
              <li id="primero">Primero</li>
              <li>Segundo</li>
              <li>Tercero
                <ul>
                  <li>Subelemento A</li>
                  <li>Subelemento B</li>
                </ul>
              </li>
              <li>Cuarto</li>
            </ul>`,
          js: `
            $(function () {
              // Prueba a comentar y descomentar cada línea
              $('ul.desordenada > li').css('border-left', '4px solid #0769ad');
              $('#primero + li').css('color', '#0769ad');
              $('#primero ~ li').css('background-color', '#e8f5fd');
              $('ul.desordenada ul li').css('font-style', 'italic');
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Pon en cursiva todos los <code>li</code> que estén dentro de <code>#menu</code> (a cualquier nivel).</li>
          <li>Pon un borde inferior solo a los <code>li</code> <strong>hijos directos</strong> de <code>#menu</code>.</li>
          <li>Cambia el color del elemento que va <strong>justo después</strong> de <code>#inicio</code>.</li>
          <li>Pon un fondo azul claro a <strong>todos</strong> los hermanos que siguen a <code>#inicio</code>.</li>
        </ol>`,
      pista: 'Espacio = descendiente, > = hijo directo, + = siguiente, ~ = todos los siguientes.',
      inicial: {
        html: `
          <ul id="menu">
            <li id="inicio">Inicio</li>
            <li>Cursos
              <ul>
                <li>DAW</li>
                <li>DAM</li>
              </ul>
            </li>
            <li>Contacto</li>
          </ul>`,
        js: `
          $(function () {
            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <ul id="menu">
            <li id="inicio">Inicio</li>
            <li>Cursos
              <ul>
                <li>DAW</li>
                <li>DAM</li>
              </ul>
            </li>
            <li>Contacto</li>
          </ul>`,
        js: `
          $(function () {
            $('#menu li').css('font-style', 'italic');
            $('#menu > li').css('border-bottom', '2px solid #0769ad');
            $('#inicio + li').css('color', '#0769ad');
            $('#inicio ~ li').css('background-color', '#e8f5fd');
          });`,
      },
    },
  },

  /* ============================================================ 5 */
  {
    id: 'filtros',
    titulo: 'Filtros: posición, contenido y estado',
    resumen: 'Afina tus selecciones: el primero, los pares, los que contienen un texto, los visibles…',
    secciones: [
      {
        titulo: 'Filtros de posición',
        texto: `
          <ul>
            <li><code>:first</code> y <code>:last</code> → el primero y el último.</li>
            <li><code>:even</code> y <code>:odd</code> → posiciones pares e impares. ⚠️ Se cuenta <strong>desde 0</strong>, así que el primer elemento es «par».</li>
            <li><code>:header</code> → todos los títulos (<code>h1</code> a <code>h6</code>).</li>
          </ul>
          <p class="aviso">Desde jQuery 3.4 se recomienda usar <strong>métodos</strong> en lugar de estos filtros: <code>.first()</code>, <code>.last()</code>, <code>.eq(n)</code>, <code>.even()</code> y <code>.odd()</code>. Funcionan igual y son más rápidos.</p>`,
        ejemplo: {
          html: `
            <h3>Clasificación</h3>
            <ol>
              <li>Ada</li>
              <li>Grace</li>
              <li>Alan</li>
              <li>Margaret</li>
              <li>Linus</li>
            </ol>`,
          js: `
            $(function () {
              $('ol li:first').css('font-weight', 'bold');
              $('ol li:last').css('color', '#6b7a90');
              $('li:even').css('background-color', '#e8f5fd');
              $(':header').css('color', '#0769ad');

              // Versión recomendada con métodos:
              $('li').eq(2).css('border', '1px dashed #0769ad');  // el tercero (índice 2)
            });`,
        },
      },
      {
        titulo: 'Filtros de contenido',
        texto: `
          <ul>
            <li><code>:contains(texto)</code> → elementos que contienen ese texto (distingue mayúsculas).</li>
            <li><code>:empty</code> → elementos vacíos (sin texto ni hijos).</li>
            <li><code>:has(selector)</code> → elementos que contienen otro elemento.</li>
          </ul>`,
        ejemplo: {
          html: `
            <p>Lorem ipsum dolor sit amet.</p>
            <p>Un párrafo con <strong>negrita</strong>.</p>
            <p>Texto sin nada especial.</p>
            <p><em></em></p>`,
          js: `
            $(function () {
              $('p:contains(dolor)').css('background-color', '#d6efff');
              $('em:empty').text('ETIQUETA VACÍA').css('color', '#0769ad');
              $('p:has(strong)').css('border', '2px solid #0769ad');
            });`,
        },
      },
      {
        titulo: 'Filtros de estado',
        texto: `
          <ul>
            <li><code>:hidden</code> y <code>:visible</code> → elementos ocultos o visibles.</li>
            <li><code>:disabled</code> y <code>:enabled</code> → campos deshabilitados o habilitados.</li>
            <li><code>:checked</code> → casillas y botones de opción marcados.</li>
            <li><code>:selected</code> → opciones seleccionadas de un <code>select</code>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <div style="display:none">Estaba oculto 👀</div>
            <p><input type="text" value="Habilitado"> <input type="text" value="Deshabilitado" disabled></p>
            <p>
              <label><input type="checkbox" checked> HTML</label>
              <label><input type="checkbox"> CSS</label>
              <label><input type="checkbox" checked> JS</label>
            </p>`,
          js: `
            $(function () {
              $('div:hidden').show('slow');
              $('input:disabled').css('background-color', '#d6efff');
              $('input:enabled').css('border', '2px solid #0769ad');
              console.log('Casillas marcadas: ' + $(':checked').length);
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Pon en negrita el <strong>primer</strong> <code>li</code> y en gris el <strong>último</strong>.</li>
          <li>Colorea el fondo de las filas <strong>impares</strong> (<code>:odd</code>).</li>
          <li>Resalta los <code>li</code> que contengan la palabra <q>jQuery</q>.</li>
          <li>Muestra en consola cuántas casillas hay marcadas.</li>
        </ol>`,
      pista: ':first, :last, :odd, :contains(jQuery) y :checked. ¡Ojo con las mayúsculas en :contains!',
      inicial: {
        html: `
          <ul>
            <li>Aprender HTML</li>
            <li>Aprender jQuery</li>
            <li>Aprender CSS</li>
            <li>Practicar jQuery</li>
            <li>Hacer el proyecto</li>
          </ul>
          <label><input type="checkbox" checked> Tarea 1</label>
          <label><input type="checkbox"> Tarea 2</label>
          <label><input type="checkbox" checked> Tarea 3</label>`,
        js: `
          $(function () {
            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <ul>
            <li>Aprender HTML</li>
            <li>Aprender jQuery</li>
            <li>Aprender CSS</li>
            <li>Practicar jQuery</li>
            <li>Hacer el proyecto</li>
          </ul>
          <label><input type="checkbox" checked> Tarea 1</label>
          <label><input type="checkbox"> Tarea 2</label>
          <label><input type="checkbox" checked> Tarea 3</label>`,
        js: `
          $(function () {
            $('li:first').css('font-weight', 'bold');
            $('li:last').css('color', 'gray');
            $('li:odd').css('background-color', '#e8f5fd');
            $('li:contains(jQuery)').css('border-left', '4px solid #0769ad');
            console.log('Marcadas: ' + $(':checked').length);
          });`,
      },
    },
  },

  /* ============================================================ 6 */
  {
    id: 'contenido-y-atributos',
    titulo: 'Leer y cambiar contenido y atributos',
    resumen: 'Usa text(), html(), val(), attr() y prop() como getters y setters.',
    secciones: [
      {
        titulo: 'Getters y setters',
        texto: `
          <p>Muchos métodos de jQuery tienen <strong>dos usos</strong>:</p>
          <ul>
            <li><strong>Getter</strong> (obtener): sin argumentos, <strong>devuelve</strong> un valor. <code>$('#titulo').text()</code></li>
            <li><strong>Setter</strong> (establecer): con argumento, <strong>cambia</strong> el valor. <code>$('#titulo').text('Hola')</code></li>
          </ul>
          <table class="tabla">
            <caption>Métodos para el contenido</caption>
            <thead><tr><th scope="col">Método</th><th scope="col">Para qué sirve</th></tr></thead>
            <tbody>
              <tr><td><code>.text()</code></td><td>El texto, sin etiquetas.</td></tr>
              <tr><td><code>.html()</code></td><td>El contenido HTML, con etiquetas.</td></tr>
              <tr><td><code>.val()</code></td><td>El valor de un campo de formulario.</td></tr>
            </tbody>
          </table>
          <p class="aviso"><strong>Seguridad:</strong> si vas a mostrar algo que ha escrito una persona usuaria, usa <code>.text()</code> y no <code>.html()</code>. Así evitas que se cuele código malicioso (ataques XSS).</p>`,
        ejemplo: {
          html: `
            <p id="introduccion">Esto es un <strong>párrafo</strong> de introducción.</p>
            <p id="primero">Texto original</p>
            <ul class="desordenada"><li>Uno</li><li>Dos</li></ul>
            <input id="nombre" type="text" value="Ada Lovelace">`,
          js: `
            $(function () {
              // Getters
              console.log($('#introduccion').text());   // sin etiquetas
              console.log($('#introduccion').html());   // con etiquetas
              console.log($('#nombre').val());

              // Setters
              $('#primero').text('Texto introducido con jQuery');
              $('.desordenada').html('<li>Elemento creado con html()</li>');
              $('#nombre').val('Grace Hopper');
            });`,
        },
      },
      {
        titulo: 'Atributos: attr(), removeAttr() y prop()',
        texto: `
          <ul>
            <li><code>.attr('href')</code> → lee un atributo.</li>
            <li><code>.attr('href', 'https://jquery.com')</code> → lo cambia.</li>
            <li><code>.attr({ title: '...', target: '_blank' })</code> → cambia varios a la vez con un objeto.</li>
            <li><code>.removeAttr('disabled')</code> → elimina un atributo.</li>
            <li><code>.prop('checked')</code> → para propiedades de <strong>verdadero/falso</strong> (<code>checked</code>, <code>disabled</code>, <code>selected</code>) usa <code>prop()</code>.</li>
            <li><code>.data('color')</code> → lee atributos <code>data-color="..."</code>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <p><a id="enlace" href="#">Un enlace</a></p>
            <p><label><input id="acepto" type="checkbox"> Acepto las condiciones</label></p>
            <button id="enviar" disabled>Enviar</button>
            <p id="tarjeta" data-color="azul">Tarjeta con data-color</p>`,
          js: `
            $(function () {
              console.log('href antes: ' + $('#enlace').attr('href'));

              $('#enlace')
                .attr({ href: 'https://jquery.com', target: '_blank' })
                .text('Ir a jquery.com');

              $('#acepto').prop('checked', true);
              console.log('¿Marcada? ' + $('#acepto').prop('checked'));

              $('#enviar').removeAttr('disabled');

              console.log('Color: ' + $('#tarjeta').data('color'));
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Copia el texto de <code>#original</code> dentro de <code>#copia</code>, pero en mayúsculas.</li>
          <li>Haz que el enlace <code>#web</code> apunte a <code>https://jquery.com</code> y que su texto sea <q>Web oficial</q>.</li>
          <li>Escribe <q>Ada</q> en el campo <code>#usuario</code> y muestra su valor en la consola.</li>
          <li>Marca la casilla <code>#recordar</code> con <code>prop()</code>.</li>
        </ol>`,
      pista: 'const texto = $("#original").text(); después texto.toUpperCase(). Para la casilla: .prop("checked", true).',
      inicial: {
        html: `
          <p id="original">jquery es divertido</p>
          <p id="copia"></p>
          <a id="web" href="#">Enlace</a>
          <p><input id="usuario" type="text"> <label><input id="recordar" type="checkbox"> Recordarme</label></p>`,
        js: `
          $(function () {
            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <p id="original">jquery es divertido</p>
          <p id="copia"></p>
          <a id="web" href="#">Enlace</a>
          <p><input id="usuario" type="text"> <label><input id="recordar" type="checkbox"> Recordarme</label></p>`,
        js: `
          $(function () {
            const texto = $('#original').text();
            $('#copia').text(texto.toUpperCase());

            $('#web').attr('href', 'https://jquery.com').text('Web oficial');

            $('#usuario').val('Ada');
            console.log($('#usuario').val());

            $('#recordar').prop('checked', true);
          });`,
      },
    },
  },

  /* ============================================================ 7 */
  {
    id: 'css-y-clases',
    titulo: 'Estilos, clases y medidas',
    resumen: 'Cambia estilos con css(), gestiona clases y consulta tamaños y posiciones.',
    secciones: [
      {
        titulo: 'El método css()',
        texto: `
          <ul>
            <li><strong>Getter</strong>: <code>$('#caja').css('color')</code> devuelve el color actual.</li>
            <li><strong>Setter</strong>: <code>$('#caja').css('color', 'blue')</code>.</li>
            <li><strong>Varios a la vez</strong>, con un objeto. Las propiedades con guion se escriben en <em>camelCase</em> (<code>backgroundColor</code>) o entre comillas (<code>'background-color'</code>).</li>
          </ul>`,
        ejemplo: {
          html: `<div id="caja">Soy una caja</div>`,
          js: `
            $(function () {
              $('#caja').css({
                color: '#ffffff',
                backgroundColor: '#0769ad',
                padding: '1rem',
                borderRadius: '8px',
                fontWeight: 'bolder',
              });

              console.log('Color de fondo: ' + $('#caja').css('background-color'));
            });`,
        },
      },
      {
        titulo: 'Mejor con clases: addClass, removeClass y toggleClass',
        texto: `
          <p>Escribir estilos en JavaScript mezcla responsabilidades. Es <strong>mejor práctica</strong> definir los estilos en el CSS y usar jQuery solo para poner o quitar clases:</p>
          <ul>
            <li><code>.addClass('activa')</code> → añade una clase.</li>
            <li><code>.removeClass('activa')</code> → la quita.</li>
            <li><code>.toggleClass('activa')</code> → la pone si no está y la quita si está.</li>
            <li><code>.hasClass('activa')</code> → devuelve <code>true</code> o <code>false</code>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <div class="tarjeta">Tarjeta 1</div>
            <div class="tarjeta apagada">Tarjeta 2</div>
            <div class="tarjeta">Tarjeta 3</div>`,
          css: `
            .tarjeta { padding: 1rem; margin: .5rem 0; border: 2px solid #0769ad; border-radius: 8px; }
            .destacada { background: #0769ad; color: #fff; }
            .apagada { opacity: .4; }`,
          js: `
            $(function () {
              $('.tarjeta').first().addClass('destacada');
              $('.tarjeta').eq(1).removeClass('apagada');
              $('.tarjeta').last().toggleClass('apagada');

              console.log($('.tarjeta').last().hasClass('apagada')); // true
            });`,
        },
      },
      {
        titulo: 'Medidas y posición',
        texto: `
          <ul>
            <li><code>.width()</code> y <code>.height()</code> → ancho y alto del contenido (getter y setter).</li>
            <li><code>.outerWidth()</code> y <code>.outerHeight()</code> → incluyen <em>padding</em> y borde.</li>
            <li><code>.offset()</code> → posición respecto al documento: <code>{ top, left }</code>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <div id="introduccion">Caja que cambia de tamaño</div>
            <p id="medidas"></p>
            <p id="posicion"></p>`,
          css: `#introduccion { width: 300px; height: 60px; background: #7acef4; padding: .5rem; }`,
          js: `
            $(function () {
              const ancho = $('#introduccion').width();
              const alto = $('#introduccion').height();
              $('#medidas').text('Antes: ' + ancho + ' x ' + alto + ' px');

              $('#introduccion').width(ancho - 100).height(alto + 40);

              const posicion = $('#introduccion').offset();
              $('#posicion').text('Posición: top ' + posicion.top + ', left ' + posicion.left);
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Añade la clase <code>.destacada</code> a la tarjeta <code>#perfil</code> y quítale la clase <code>.apagada</code>.</li>
          <li>Con un único <code>css()</code> y un objeto, dale <code>padding</code> de <code>20px</code> y <code>borderRadius</code> de <code>12px</code>.</li>
          <li>Escribe en <code>#medidas</code> el ancho y el alto de la tarjeta.</li>
        </ol>`,
      pista: 'Puedes encadenar: $("#perfil").addClass("destacada").removeClass("apagada").css({ ... })',
      inicial: {
        html: `
          <div id="perfil" class="apagada">👩‍💻 Perfil de estudiante</div>
          <p id="medidas"></p>`,
        css: `
          #perfil { width: 260px; border: 2px solid #0769ad; }
          .destacada { background: #0769ad; color: #fff; }
          .apagada { opacity: .4; }`,
        js: `
          $(function () {
            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <div id="perfil" class="apagada">👩‍💻 Perfil de estudiante</div>
          <p id="medidas"></p>`,
        css: `
          #perfil { width: 260px; border: 2px solid #0769ad; }
          .destacada { background: #0769ad; color: #fff; }
          .apagada { opacity: .4; }`,
        js: `
          $(function () {
            const $perfil = $('#perfil');

            $perfil
              .addClass('destacada')
              .removeClass('apagada')
              .css({ padding: '20px', borderRadius: '12px' });

            $('#medidas').text('Ancho: ' + $perfil.width() + ' px · Alto: ' + $perfil.height() + ' px');
          });`,
      },
    },
  },

  /* ============================================================ 8 */
  {
    id: 'dom-anadir',
    titulo: 'Modificar el DOM I: añadir y mover',
    resumen: 'Inserta elementos dentro, antes o después de otros con append, prepend, before y after.',
    secciones: [
      {
        titulo: 'Dentro: append() y prepend()',
        texto: `
          <ul>
            <li><code>$('#lista').append(contenido)</code> → añade <strong>al final, dentro</strong>.</li>
            <li><code>$('#lista').prepend(contenido)</code> → añade <strong>al principio, dentro</strong>.</li>
            <li>Las funciones «contrarias» son <code>appendTo()</code> y <code>prependTo()</code>: hacen lo mismo pero se escriben al revés: <code>$('&lt;li&gt;Hola&lt;/li&gt;').appendTo('#lista')</code>.</li>
          </ul>
          <p class="aviso">Si añades un elemento que <strong>ya existe</strong> en la página, jQuery lo <strong>mueve</strong> (desaparece de su sitio original).</p>`,
        ejemplo: {
          html: `
            <h3>Ordenada</h3>
            <ol class="ordenada"><li>A</li><li>B</li></ol>
            <h3>Desordenada</h3>
            <ul class="desordenada"><li id="primero">Soy #primero</li><li>C</li></ul>
            <p id="introduccion">Introducción.</p>`,
          js: `
            $(function () {
              $('#introduccion').append(' <strong>MÁS TEXTO NUEVO</strong>');

              $('<li>Creado con appendTo</li>').appendTo('.ordenada');
              $('.ordenada').prepend('<li>Al principio</li>');

              // #primero ya existe: se MUEVE a la lista ordenada
              $('.ordenada').append($('#primero'));
            });`,
        },
      },
      {
        titulo: 'Fuera: before() y after()',
        texto: `
          <ul>
            <li><code>$('h1').before(contenido)</code> → añade <strong>antes</strong>, como hermano.</li>
            <li><code>$('h1').after(contenido)</code> → añade <strong>después</strong>, como hermano.</li>
            <li>Contrarias: <code>insertBefore()</code> e <code>insertAfter()</code>.</li>
          </ul>`,
        ejemplo: {
          html: `<h1>Título</h1><p>Párrafo de contenido.</p>`,
          js: `
            $(function () {
              $('h1').before('<h2>Antes del título</h2>');
              $('h1').after('<h3>Después del título</h3>');
              $('<hr>').insertAfter('p');
            });`,
        },
      },
      {
        titulo: 'Crear elementos de forma segura',
        texto: `
          <p>Cuando el texto viene de una variable (o de la persona usuaria), es mejor crear el elemento vacío y luego darle el texto con <code>.text()</code>:</p>`,
        ejemplo: {
          html: `<ul id="lista"></ul>`,
          js: `
            $(function () {
              const frutas = ['Manzana', 'Pera', '<b>Uva</b>'];

              for (const fruta of frutas) {
                const $elemento = $('<li>').text(fruta);  // el HTML se muestra como texto
                $('#lista').append($elemento);
              }
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Recorre el array <code>modulos</code> y añade cada módulo como <code>&lt;li&gt;</code> al final de <code>#modulos</code>.</li>
          <li>Añade al principio de la lista un <code>&lt;li&gt;</code> con el texto <q>Módulos de 2.º de DAW</q>.</li>
          <li>Añade <strong>después</strong> de la lista un párrafo que diga cuántos módulos hay.</li>
        </ol>`,
      pista: 'for (const modulo of modulos) { ... append(...) }. Para el total: modulos.length.',
      inicial: {
        html: `<ul id="modulos"></ul>`,
        js: `
          $(function () {
            const modulos = ['Desarrollo en cliente', 'Desarrollo en servidor', 'Despliegue', 'Diseño de interfaces'];

            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `<ul id="modulos"></ul>`,
        js: `
          $(function () {
            const modulos = ['Desarrollo en cliente', 'Desarrollo en servidor', 'Despliegue', 'Diseño de interfaces'];
            const $lista = $('#modulos');

            for (const modulo of modulos) {
              $lista.append($('<li>').text(modulo));
            }

            $lista.prepend('<li><strong>Módulos de 2.º de DAW</strong></li>');
            $lista.after($('<p>').text('Total: ' + modulos.length + ' módulos'));
          });`,
      },
    },
  },

  /* ============================================================ 9 */
  {
    id: 'dom-modificar',
    titulo: 'Modificar el DOM II: envolver, reemplazar, eliminar y clonar',
    resumen: 'Usa wrap, replaceWith, empty, remove y clone para transformar la página.',
    secciones: [
      {
        titulo: 'Envolver y reemplazar',
        texto: `
          <ul>
            <li><code>.wrap('&lt;div class="parrafo"&gt;&lt;/div&gt;')</code> → mete cada elemento dentro de otro.</li>
            <li><code>.wrapInner('&lt;em&gt;&lt;/em&gt;')</code> → envuelve el <strong>contenido</strong> de cada elemento.</li>
            <li><code>.unwrap()</code> → quita el elemento padre.</li>
            <li><code>.replaceWith('&lt;em&gt;Nuevo&lt;/em&gt;')</code> → sustituye un elemento por otro. Contraria: <code>replaceAll()</code>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <p>Primer párrafo</p>
            <p>Segundo párrafo</p>
            <ul><li>Uno</li><li>Dos</li><li id="tercero">Tres</li></ul>`,
          css: `.parrafo { border: 2px dashed #0769ad; padding: .25rem .75rem; margin: .5rem 0; }`,
          js: `
            $(function () {
              $('p').wrap("<div class='parrafo'></div>");
              $('p').wrapInner('<em></em>');
              $('li#tercero').replaceWith('<li><strong>TERCERO (reemplazado)</strong></li>');
            });`,
        },
      },
      {
        titulo: 'Vaciar, eliminar y clonar',
        texto: `
          <ul>
            <li><code>.empty()</code> → vacía el contenido, pero el elemento <strong>sigue</strong> en la página.</li>
            <li><code>.remove()</code> → elimina el elemento <strong>completo</strong>.</li>
            <li><code>.clone()</code> → crea una copia. Con <code>.clone(true)</code> se copian también sus <strong>eventos</strong>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <h1>Me van a eliminar</h1>
            <ol class="ordenada">
              <li id="segundo">Me van a clonar</li>
              <li id="cuarto">Me van a vaciar</li>
            </ol>`,
          css: `li { min-height: 1.5em; border-bottom: 1px solid #7acef4; }`,
          js: `
            $(function () {
              $('li#cuarto').empty();
              $('h1').remove();
              $('li#segundo').clone().appendTo('ol.ordenada');

              console.log('Elementos en la lista: ' + $('ol.ordenada li').length);
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Envuelve cada <code>.aviso</code> en un <code>&lt;div class="caja"&gt;&lt;/div&gt;</code>.</li>
          <li>Reemplaza el párrafo <code>#antiguo</code> por un <code>&lt;h2&gt;</code> con el texto <q>Título nuevo</q>.</li>
          <li>Vacía la lista <code>#borrador</code> (que quede la lista, sin elementos).</li>
          <li>Clona la tarjeta <code>.plantilla</code> dos veces y añade las copias al final de <code>#tarjetas</code>.</li>
        </ol>`,
      pista: 'wrap(), replaceWith(), empty() y clone().appendTo(). Puedes usar un bucle for para clonar dos veces.',
      inicial: {
        html: `
          <p class="aviso">Aviso 1</p>
          <p class="aviso">Aviso 2</p>
          <p id="antiguo">Título antiguo</p>
          <ul id="borrador"><li>Borrar</li><li>Borrar</li></ul>
          <div id="tarjetas"><div class="plantilla">🃏 Tarjeta</div></div>`,
        css: `
          .caja { background: #e8f5fd; padding: .25rem 1rem; margin: .5rem 0; }
          #borrador { border: 1px dashed #0769ad; min-height: 1rem; }
          .plantilla { display: inline-block; padding: .5rem 1rem; margin: .25rem; border: 2px solid #0769ad; border-radius: 6px; }`,
        js: `
          $(function () {
            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <p class="aviso">Aviso 1</p>
          <p class="aviso">Aviso 2</p>
          <p id="antiguo">Título antiguo</p>
          <ul id="borrador"><li>Borrar</li><li>Borrar</li></ul>
          <div id="tarjetas"><div class="plantilla">🃏 Tarjeta</div></div>`,
        css: `
          .caja { background: #e8f5fd; padding: .25rem 1rem; margin: .5rem 0; }
          #borrador { border: 1px dashed #0769ad; min-height: 1rem; }
          .plantilla { display: inline-block; padding: .5rem 1rem; margin: .25rem; border: 2px solid #0769ad; border-radius: 6px; }`,
        js: `
          $(function () {
            $('.aviso').wrap('<div class="caja"></div>');
            $('#antiguo').replaceWith('<h2>Título nuevo</h2>');
            $('#borrador').empty();

            for (let i = 0; i < 2; i++) {
              $('.plantilla').first().clone().appendTo('#tarjetas');
            }
          });`,
      },
    },
  },

  /* ============================================================ 10 */
  {
    id: 'eventos',
    titulo: 'Eventos',
    resumen: 'Reacciona a lo que hace la persona usuaria: clics, teclas, formularios… con on().',
    secciones: [
      {
        titulo: 'Escuchar eventos con on()',
        texto: `
          <p>Un <strong>evento</strong> es algo que ocurre en la página: un clic, una tecla, el envío de un formulario… Con jQuery los escuchamos así:</p>
          ${bloqueCodigo(`
            $('#boton').on('click', function () {
              // Esto se ejecuta cada vez que se hace clic
            });

            // Forma abreviada (también válida)
            $('#boton').click(function () { ... });
          `)}
          <p>Dentro de la función, <code>this</code> es el elemento que ha recibido el evento. Para usar métodos de jQuery con él, lo envolvemos: <code>$(this)</code>.</p>
          <table class="tabla">
            <caption>Eventos más habituales</caption>
            <thead><tr><th scope="col">Tipo</th><th scope="col">Eventos</th></tr></thead>
            <tbody>
              <tr><td>Ratón</td><td><code>click</code>, <code>dblclick</code>, <code>mouseenter</code>, <code>mouseleave</code>, <code>hover()</code></td></tr>
              <tr><td>Teclado</td><td><code>keydown</code>, <code>keyup</code></td></tr>
              <tr><td>Formularios</td><td><code>input</code>, <code>change</code>, <code>submit</code>, <code>focus</code>, <code>blur</code></td></tr>
              <tr><td>Documento</td><td><code>ready</code>, <code>scroll</code>, <code>resize</code></td></tr>
            </tbody>
          </table>
          <p>Tienes la lista completa en la <a href="https://oscarotero.com/jquery/" target="_blank" rel="noopener">chuleta de Óscar Otero</a>.</p>`,
        ejemplo: {
          html: `
            <button id="sumar">Haz clic</button>
            <p>Clics: <strong id="contador">0</strong></p>
            <ul class="colores">
              <li>Pasa el ratón por aquí</li>
              <li>Y por aquí</li>
            </ul>`,
          css: `.encima { background: #7acef4; }`,
          js: `
            $(function () {
              let clics = 0;

              $('#sumar').on('click', function () {
                clics++;
                $('#contador').text(clics);
                $(this).text('¡Otra vez!');
              });

              $('.colores li').hover(
                function () { $(this).addClass('encima'); },   // al entrar
                function () { $(this).removeClass('encima'); } // al salir
              );
            });`,
        },
      },
      {
        titulo: 'El objeto evento y preventDefault()',
        texto: `
          <p>La función recibe un parámetro (lo llamamos <code>evento</code>) con información útil:</p>
          <ul>
            <li><code>evento.type</code> → tipo de evento.</li>
            <li><code>evento.target</code> → elemento donde se originó.</li>
            <li><code>evento.key</code> → tecla pulsada.</li>
            <li><code>evento.preventDefault()</code> → <strong>cancela</strong> la acción por defecto (por ejemplo, que un formulario recargue la página).</li>
          </ul>`,
        ejemplo: {
          html: `
            <form id="formulario">
              <label for="correo">Correo:</label>
              <input id="correo" type="text">
              <button type="submit">Enviar</button>
            </form>
            <p id="resultado" role="status"></p>`,
          js: `
            $(function () {
              $('#correo').on('keyup', function (evento) {
                console.log('Tecla: ' + evento.key);
              });

              $('#formulario').on('submit', function (evento) {
                evento.preventDefault(); // no recarga la página
                const correo = $('#correo').val().trim();

                if (correo.includes('@')) {
                  $('#resultado').text('✅ Enviado: ' + correo);
                } else {
                  $('#resultado').text('❌ Escribe un correo válido');
                }
              });
            });`,
        },
      },
      {
        titulo: 'Delegación de eventos, off() y one()',
        texto: `
          <p>Si añadimos elementos <strong>después</strong> de asignar el evento, esos elementos nuevos no lo tendrán. La solución es la <strong>delegación</strong>: ponemos el evento en el padre e indicamos qué hijos deben reaccionar.</p>
          ${bloqueCodigo(`
            // Funciona también con los li que se añadan más tarde
            $('#lista').on('click', 'li', function () {
              $(this).toggleClass('hecha');
            });
          `)}
          <ul>
            <li><code>.off('click')</code> → quita el evento.</li>
            <li><code>.one('click', fn)</code> → el evento se ejecuta <strong>solo una vez</strong>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <button id="anadir">Añadir elemento</button>
            <button id="una-vez">Solo funciono una vez</button>
            <ul id="lista"><li>Haz clic para tachar</li></ul>`,
          css: `.hecha { text-decoration: line-through; color: #6b7a90; } li { cursor: pointer; }`,
          js: `
            $(function () {
              let numero = 1;

              $('#anadir').on('click', function () {
                numero++;
                $('#lista').append($('<li>').text('Elemento ' + numero));
              });

              // Delegación: también vale para los li nuevos
              $('#lista').on('click', 'li', function () {
                $(this).toggleClass('hecha');
              });

              $('#una-vez').one('click', function () {
                console.log('¡Hecho! Ya no volveré a funcionar');
              });
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <p>Crea un <strong>contador de caracteres</strong> para un mensaje de 140 caracteres como máximo:</p>
        <ol>
          <li>Cada vez que se escriba en <code>#mensaje</code> (evento <code>input</code>), muestra en <code>#restantes</code> cuántos caracteres quedan.</li>
          <li>Si quedan menos de 20, añade la clase <code>.alerta</code> a <code>#restantes</code>; si no, quítala.</li>
          <li>El botón <code>#publicar</code> debe estar deshabilitado si el mensaje está vacío o supera los 140 caracteres.</li>
          <li>Al enviar el formulario, evita que se recargue la página y añade el mensaje a <code>#publicados</code>.</li>
        </ol>`,
      pista: 'toggleClass("alerta", condicion) pone o quita la clase según la condición. Para el botón: .prop("disabled", condicion).',
      inicial: {
        html: `
          <form id="formulario">
            <label for="mensaje">Tu mensaje</label><br>
            <textarea id="mensaje" rows="3" cols="40"></textarea>
            <p>Quedan <strong id="restantes">140</strong> caracteres</p>
            <button id="publicar" type="submit" disabled>Publicar</button>
          </form>
          <ul id="publicados"></ul>`,
        css: `.alerta { color: #b42318; }`,
        js: `
          $(function () {
            const MAXIMO = 140;

            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <form id="formulario">
            <label for="mensaje">Tu mensaje</label><br>
            <textarea id="mensaje" rows="3" cols="40"></textarea>
            <p>Quedan <strong id="restantes">140</strong> caracteres</p>
            <button id="publicar" type="submit" disabled>Publicar</button>
          </form>
          <ul id="publicados"></ul>`,
        css: `.alerta { color: #b42318; }`,
        js: `
          $(function () {
            const MAXIMO = 140;
            const $mensaje = $('#mensaje');

            $mensaje.on('input', function () {
              const longitud = $(this).val().length;
              const restantes = MAXIMO - longitud;

              $('#restantes').text(restantes).toggleClass('alerta', restantes < 20);
              $('#publicar').prop('disabled', longitud === 0 || restantes < 0);
            });

            $('#formulario').on('submit', function (evento) {
              evento.preventDefault();
              $('#publicados').append($('<li>').text($mensaje.val()));
              $mensaje.val('').trigger('input');
            });
          });`,
      },
    },
  },

  /* ============================================================ 11 */
  {
    id: 'efectos',
    titulo: 'Efectos y animaciones',
    resumen: 'Muestra, oculta y anima elementos con hide, show, fade, slide y animate.',
    secciones: [
      {
        titulo: 'Mostrar y ocultar',
        texto: `
          <table class="tabla">
            <caption>Métodos de efectos</caption>
            <thead><tr><th scope="col">Familia</th><th scope="col">Ocultar</th><th scope="col">Mostrar</th><th scope="col">Alternar</th></tr></thead>
            <tbody>
              <tr><td>Básico</td><td><code>hide()</code></td><td><code>show()</code></td><td><code>toggle()</code></td></tr>
              <tr><td>Desvanecer</td><td><code>fadeOut()</code></td><td><code>fadeIn()</code></td><td><code>fadeToggle()</code></td></tr>
              <tr><td>Deslizar</td><td><code>slideUp()</code></td><td><code>slideDown()</code></td><td><code>slideToggle()</code></td></tr>
            </tbody>
          </table>
          <p>Todos aceptan una <strong>duración</strong>: <code>'slow'</code>, <code>'fast'</code> o milisegundos (<code>400</code>). Y una función <strong>callback</strong> que se ejecuta al terminar.</p>
          <p class="aviso"><strong>Accesibilidad:</strong> algunas personas se marean con las animaciones. Si su sistema pide reducir el movimiento, podemos desactivar todos los efectos de jQuery con <code>$.fx.off = true</code>.</p>`,
        ejemplo: {
          html: `
            <p>
              <button id="ocultar">hide</button>
              <button id="mostrar">show</button>
              <button id="desvanecer">fadeToggle</button>
              <button id="deslizar">slideToggle</button>
            </p>
            <div id="caja">📦 Soy una caja</div>`,
          css: `#caja { width: 220px; padding: 1.5rem; background: #0769ad; color: #fff; border-radius: 8px; text-align: center; }`,
          js: `
            $(function () {
              // Respeta la preferencia de reducir movimiento
              if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                $.fx.off = true;
              }

              $('#ocultar').on('click', function () { $('#caja').hide('slow'); });
              $('#mostrar').on('click', function () { $('#caja').show(400); });
              $('#desvanecer').on('click', function () { $('#caja').fadeToggle(); });

              $('#deslizar').on('click', function () {
                $('#caja').slideToggle('fast', function () {
                  console.log('Animación terminada');
                });
              });
            });`,
        },
      },
      {
        titulo: 'animate(), stop(), delay() y encadenar',
        texto: `
          <ul>
            <li><code>.animate({ propiedades }, duración)</code> → anima propiedades <strong>numéricas</strong> de CSS (<code>width</code>, <code>left</code>, <code>opacity</code>…). Los colores no se pueden animar sin plugins como <a href="https://jqueryui.com/" target="_blank" rel="noopener">jQuery UI</a>.</li>
            <li><code>.stop()</code> → detiene la animación en curso (evita que se acumulen si se pulsa muchas veces).</li>
            <li><code>.delay(ms)</code> → espera antes de la siguiente animación.</li>
            <li>Las animaciones encadenadas se ejecutan <strong>una detrás de otra</strong>.</li>
          </ul>`,
        ejemplo: {
          html: `
            <p><button id="animar">Animar</button> <button id="parar">Parar</button></p>
            <div id="bola"></div>`,
          css: `#bola { position: relative; left: 0; width: 50px; height: 50px; background: #7acef4; border: 3px solid #0769ad; border-radius: 50%; }`,
          js: `
            $(function () {
              $('#animar').on('click', function () {
                $('#bola')
                  .stop(true)
                  .animate({ left: '250px' }, 800)
                  .delay(200)
                  .animate({ width: '100px', height: '100px' }, 400)
                  .animate({ left: '0', width: '50px', height: '50px' }, 800);
              });

              $('#parar').on('click', function () {
                $('#bola').stop(true);
              });
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <p>Crea un <strong>acordeón de preguntas frecuentes</strong> accesible:</p>
        <ol>
          <li>Al hacer clic en una pregunta (<code>.pregunta</code>), su respuesta (el elemento <code>.respuesta</code> que va <strong>justo después</strong>) se despliega con <code>slideToggle()</code>.</li>
          <li>Las demás respuestas se cierran con <code>slideUp()</code>.</li>
          <li>Actualiza <code>aria-expanded</code> de cada botón a <code>"true"</code> o <code>"false"</code>.</li>
        </ol>`,
      pista: '$(this).next() es la respuesta. Para las demás: $(".respuesta").not(respuesta).slideUp(). Para el atributo: .attr("aria-expanded", "true").',
      inicial: {
        html: `
          <h2>Preguntas frecuentes</h2>
          <button class="pregunta" aria-expanded="false">¿Qué es jQuery?</button>
          <div class="respuesta">Una librería de JavaScript.</div>
          <button class="pregunta" aria-expanded="false">¿Sigue usándose?</button>
          <div class="respuesta">Sí, en muchísimas webs.</div>
          <button class="pregunta" aria-expanded="false">¿Es difícil?</button>
          <div class="respuesta">¡Para nada! Ya lo estás viendo.</div>`,
        css: `
          .pregunta { display: block; width: 100%; text-align: left; margin-top: .5rem; }
          .respuesta { display: none; padding: .75rem; background: #e8f5fd; }`,
        js: `
          $(function () {
            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <h2>Preguntas frecuentes</h2>
          <button class="pregunta" aria-expanded="false">¿Qué es jQuery?</button>
          <div class="respuesta">Una librería de JavaScript.</div>
          <button class="pregunta" aria-expanded="false">¿Sigue usándose?</button>
          <div class="respuesta">Sí, en muchísimas webs.</div>
          <button class="pregunta" aria-expanded="false">¿Es difícil?</button>
          <div class="respuesta">¡Para nada! Ya lo estás viendo.</div>`,
        css: `
          .pregunta { display: block; width: 100%; text-align: left; margin-top: .5rem; }
          .respuesta { display: none; padding: .75rem; background: #e8f5fd; }`,
        js: `
          $(function () {
            $('.pregunta').on('click', function () {
              const $pregunta = $(this);
              const $respuesta = $pregunta.next('.respuesta');
              const estabaAbierta = $pregunta.attr('aria-expanded') === 'true';

              $('.respuesta').not($respuesta).slideUp();
              $('.pregunta').not($pregunta).attr('aria-expanded', 'false');

              $respuesta.slideToggle();
              $pregunta.attr('aria-expanded', String(!estabaAbierta));
            });
          });`,
      },
    },
  },

  /* ============================================================ 12 */
  {
    id: 'recorrer-dom',
    titulo: 'Recorrer el DOM, each() y encadenamiento',
    resumen: 'Muévete por el árbol con parent, children, find, siblings, next, closest y recorre colecciones con each.',
    secciones: [
      {
        titulo: 'Moverse por el árbol',
        texto: `
          <p>Partiendo de un elemento, podemos «viajar» a sus familiares:</p>
          <table class="tabla">
            <caption>Métodos para recorrer el DOM</caption>
            <thead><tr><th scope="col">Método</th><th scope="col">Devuelve</th></tr></thead>
            <tbody>
              <tr><td><code>.parent()</code></td><td>El padre directo.</td></tr>
              <tr><td><code>.closest('selector')</code></td><td>El antepasado más cercano que cumple el selector (¡muy útil!).</td></tr>
              <tr><td><code>.children()</code></td><td>Los hijos directos.</td></tr>
              <tr><td><code>.find('selector')</code></td><td>Los descendientes que cumplen el selector.</td></tr>
              <tr><td><code>.siblings()</code></td><td>Los hermanos (sin incluirse).</td></tr>
              <tr><td><code>.next()</code> / <code>.prev()</code></td><td>El hermano siguiente / anterior.</td></tr>
              <tr><td><code>.first()</code>, <code>.last()</code>, <code>.eq(n)</code>, <code>.filter()</code>, <code>.not()</code></td><td>Filtran la colección.</td></tr>
            </tbody>
          </table>`,
        ejemplo: {
          html: `
            <table class="tabla-notas">
              <tr><td>Ada</td><td>9</td><td><button class="borrar">Borrar</button></td></tr>
              <tr><td>Grace</td><td>8</td><td><button class="borrar">Borrar</button></td></tr>
              <tr><td>Alan</td><td>7</td><td><button class="borrar">Borrar</button></td></tr>
            </table>`,
          css: `.tabla-notas td { padding: .4rem .8rem; border-bottom: 1px solid #7acef4; } .seleccionada { background: #d6efff; }`,
          js: `
            $(function () {
              // closest: desde el botón subimos hasta su fila
              $('.borrar').on('click', function () {
                $(this).closest('tr').fadeOut(300, function () {
                  $(this).remove();
                });
              });

              // siblings: resalta la fila pulsada y quita el resalte a las demás
              $('.tabla-notas tr').on('click', function () {
                $(this).addClass('seleccionada').siblings().removeClass('seleccionada');
              });

              console.log('Celdas de la primera fila: ' + $('tr').first().children().length);
            });`,
        },
      },
      {
        titulo: 'Recorrer colecciones con each()',
        texto: `
          <p><code>.each()</code> ejecuta una función <strong>para cada elemento</strong> de la colección. Recibe el <strong>índice</strong> (posición, desde 0) y el elemento. Dentro, <code>$(this)</code> es el elemento actual.</p>
          <p>Casi todos los métodos devuelven el propio objeto jQuery, por eso podemos <strong>encadenar</strong> llamadas: <code>$(this).addClass('a').text('b').fadeIn()</code>.</p>`,
        ejemplo: {
          html: `
            <ul id="ranking">
              <li data-puntos="120">Equipo azul</li>
              <li data-puntos="95">Equipo celeste</li>
              <li data-puntos="150">Equipo marino</li>
            </ul>
            <p id="total"></p>`,
          js: `
            $(function () {
              let total = 0;

              $('#ranking li').each(function (indice) {
                const puntos = $(this).data('puntos');
                total += puntos;
                $(this).prepend((indice + 1) + '. ').append(' → ' + puntos + ' puntos');
              });

              $('#total').text('Total: ' + total + ' puntos');
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Con <code>each()</code>, numera cada <code>li</code> de <code>#lista</code> (<q>1. Pan</q>, <q>2. Leche</q>…).</li>
          <li>Cada <code>li</code> tiene un botón <code>.subir</code>. Al pulsarlo, ese <code>li</code> debe colocarse <strong>antes</strong> de su hermano anterior.</li>
          <li>Al hacer clic en el texto de un <code>li</code>, resáltalo con la clase <code>.activo</code> y quítasela a sus hermanos.</li>
        </ol>`,
      pista: 'const $li = $(this).closest("li"); $li.prev().before($li); Para resaltar: addClass(...).siblings().removeClass(...).',
      inicial: {
        html: `
          <ul id="lista">
            <li><span class="texto">Pan</span> <button class="subir">⬆</button></li>
            <li><span class="texto">Leche</span> <button class="subir">⬆</button></li>
            <li><span class="texto">Fruta</span> <button class="subir">⬆</button></li>
          </ul>`,
        css: `.activo { background: #d6efff; } .texto { cursor: pointer; }`,
        js: `
          $(function () {
            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <ul id="lista">
            <li><span class="texto">Pan</span> <button class="subir">⬆</button></li>
            <li><span class="texto">Leche</span> <button class="subir">⬆</button></li>
            <li><span class="texto">Fruta</span> <button class="subir">⬆</button></li>
          </ul>`,
        css: `.activo { background: #d6efff; } .texto { cursor: pointer; }`,
        js: `
          $(function () {
            $('#lista .texto').each(function (indice) {
              $(this).prepend((indice + 1) + '. ');
            });

            $('#lista').on('click', '.subir', function () {
              const $li = $(this).closest('li');
              $li.prev().before($li);
            });

            $('#lista').on('click', '.texto', function () {
              $(this).closest('li').addClass('activo').siblings().removeClass('activo');
            });
          });`,
      },
    },
  },

  /* ============================================================ 13 */
  {
    id: 'ajax',
    titulo: 'AJAX con jQuery',
    resumen: 'Pide datos a un servidor sin recargar la página con $.ajax, $.getJSON y $.post.',
    secciones: [
      {
        titulo: 'Recordatorio: ¿qué es AJAX?',
        texto: `
          <p><strong>AJAX</strong> permite pedir datos a un servidor <strong>sin recargar la página</strong>. Ya lo hemos hecho con <code>fetch()</code>; jQuery ofrece sus propios métodos:</p>
          <table class="tabla">
            <caption>Métodos AJAX de jQuery</caption>
            <thead><tr><th scope="col">Método</th><th scope="col">Uso</th></tr></thead>
            <tbody>
              <tr><td><code>$.ajax({ ... })</code></td><td>El más completo: configuramos todo con un objeto.</td></tr>
              <tr><td><code>$.getJSON(url)</code></td><td>Petición GET que espera JSON.</td></tr>
              <tr><td><code>$.get(url)</code></td><td>Petición GET.</td></tr>
              <tr><td><code>$.post(url, datos)</code></td><td>Petición POST para enviar datos.</td></tr>
              <tr><td><code>$('#caja').load(url)</code></td><td>Carga HTML directamente dentro de un elemento.</td></tr>
            </tbody>
          </table>
          <p>Para gestionar la respuesta encadenamos:</p>
          <ul>
            <li><code>.done(function (datos) { ... })</code> → si todo va bien.</li>
            <li><code>.fail(function () { ... })</code> → si hay un error.</li>
            <li><code>.always(function () { ... })</code> → siempre, al terminar.</li>
          </ul>
          <p>En los ejemplos usamos <a href="https://jsonplaceholder.typicode.com/" target="_blank" rel="noopener">JSONPlaceholder</a>, una API gratuita de pruebas.</p>`,
        ejemplo: {
          html: `
            <button id="cargar">Cargar personas usuarias</button>
            <p id="estado" role="status"></p>
            <ul id="personas"></ul>`,
          js: `
            $(function () {
              $('#cargar').on('click', function () {
                $('#estado').text('Cargando…');

                $.ajax({
                  url: 'https://jsonplaceholder.typicode.com/users',
                  method: 'GET',
                  dataType: 'json',
                })
                  .done(function (personas) {
                    $('#personas').empty();
                    $.each(personas, function (indice, persona) {
                      $('#personas').append($('<li>').text(persona.name + ' (' + persona.email + ')'));
                    });
                    $('#estado').text('Se han cargado ' + personas.length + ' personas.');
                  })
                  .fail(function () {
                    $('#estado').text('❌ No se han podido cargar los datos.');
                  });
              });
            });`,
        },
      },
      {
        titulo: 'Atajos: $.getJSON y $.post',
        texto: `
          <p>Para casos sencillos hay atajos. Fíjate en <code>$.each(array, funcion)</code>: es la versión de <code>each</code> para recorrer arrays u objetos normales.</p>`,
        ejemplo: {
          html: `
            <button id="tarea">Ver una tarea</button>
            <button id="enviar">Enviar una publicación</button>
            <pre id="salida"></pre>`,
          css: `#salida { background: #131b28; color: #7acef4; padding: 1rem; border-radius: 6px; white-space: pre-wrap; }`,
          js: `
            $(function () {
              $('#tarea').on('click', function () {
                $.getJSON('https://jsonplaceholder.typicode.com/todos/1')
                  .done(function (tarea) {
                    $('#salida').text(JSON.stringify(tarea, null, 2));
                  });
              });

              $('#enviar').on('click', function () {
                const publicacion = { title: 'Hola', body: 'Aprendiendo jQuery', userId: 1 };

                $.post('https://jsonplaceholder.typicode.com/posts', publicacion)
                  .done(function (respuesta) {
                    $('#salida').text('Creada con id ' + respuesta.id + '\\n' + JSON.stringify(respuesta, null, 2));
                  })
                  .fail(function () {
                    $('#salida').text('Error al enviar');
                  });
              });
            });`,
        },
      },
    ],
    reto: {
      enunciado: `
        <ol>
          <li>Al pulsar <code>#cargar</code>, pide las publicaciones a <code>https://jsonplaceholder.typicode.com/posts?_limit=5</code>.</li>
          <li>Mientras carga, muestra <q>Cargando…</q> en <code>#estado</code> y deshabilita el botón.</li>
          <li>Por cada publicación, añade a <code>#publicaciones</code> un <code>&lt;article&gt;</code> con un <code>&lt;h3&gt;</code> (título) y un <code>&lt;p&gt;</code> (cuerpo).</li>
          <li>Si hay un error, muéstralo en <code>#estado</code>. Al terminar (bien o mal), vuelve a habilitar el botón.</li>
        </ol>`,
      pista: 'Usa $.getJSON(url).done(...).fail(...).always(...). Recorre con $.each(publicaciones, function (i, publicacion) { ... }).',
      inicial: {
        html: `
          <button id="cargar">Cargar publicaciones</button>
          <p id="estado" role="status"></p>
          <div id="publicaciones"></div>`,
        css: `article { border-left: 4px solid #0769ad; padding-left: 1rem; margin: 1rem 0; }`,
        js: `
          $(function () {
            const URL_PUBLICACIONES = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

            // Escribe aquí tu código
          });`,
      },
      solucion: {
        html: `
          <button id="cargar">Cargar publicaciones</button>
          <p id="estado" role="status"></p>
          <div id="publicaciones"></div>`,
        css: `article { border-left: 4px solid #0769ad; padding-left: 1rem; margin: 1rem 0; }`,
        js: `
          $(function () {
            const URL_PUBLICACIONES = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

            function crearArticulo(publicacion) {
              return $('<article>').append(
                $('<h3>').text(publicacion.title),
                $('<p>').text(publicacion.body)
              );
            }

            $('#cargar').on('click', function () {
              const $boton = $(this).prop('disabled', true);
              $('#estado').text('Cargando…');

              $.getJSON(URL_PUBLICACIONES)
                .done(function (publicaciones) {
                  $('#publicaciones').empty();
                  $.each(publicaciones, function (indice, publicacion) {
                    $('#publicaciones').append(crearArticulo(publicacion));
                  });
                  $('#estado').text('');
                })
                .fail(function () {
                  $('#estado').text('❌ Error al cargar las publicaciones');
                })
                .always(function () {
                  $boton.prop('disabled', false);
                });
            });
          });`,
      },
    },
  },

  /* ============================================================ 14 */
  {
    id: 'proyecto-final',
    titulo: 'Proyecto final: lista de tareas',
    resumen: 'Junta todo lo aprendido para crear una aplicación de tareas completa y accesible.',
    secciones: [
      {
        titulo: 'Qué tienes que construir',
        texto: `
          <p>Es hora de combinar selectores, manipulación del DOM, eventos, efectos y recorrido del árbol. Vas a construir una <strong>lista de tareas</strong> que cumpla estos requisitos:</p>
          <ol>
            <li>Al enviar el formulario se añade una tarea nueva (sin recargar la página). Si el campo está vacío, no se añade nada y el foco vuelve al campo.</li>
            <li>Cada tarea tiene una <strong>casilla</strong> para marcarla como hecha (clase <code>.hecha</code>) y un botón para <strong>eliminarla</strong> con <code>fadeOut</code>.</li>
            <li>Un contador muestra cuántas tareas quedan <strong>pendientes</strong>.</li>
            <li>Tres botones permiten <strong>filtrar</strong>: todas, pendientes y hechas.</li>
            <li>Usa <strong>delegación de eventos</strong>, porque las tareas se crean dinámicamente.</li>
          </ol>
          <p>Te damos el HTML y el CSS preparados. ¡El JavaScript es cosa tuya! Si te atascas, tienes la solución al final.</p>
          <p class="aviso"><strong>Convención útil:</strong> muchas personas que programan con jQuery ponen <code>$</code> delante del nombre de las variables que guardan objetos jQuery (<code>$lista</code>, <code>$entrada</code>) para distinguirlas.</p>`,
      },
    ],
    reto: {
      enunciado: `<p>Completa la lista de tareas siguiendo los requisitos de arriba.</p>`,
      pista: 'Crea cada tarea con $("<li>").append(...). Para la casilla: $lista.on("change", "input[type=checkbox]", ...). Para filtrar: recorre los li con each() y usa .toggle(visible).',
      inicial: {
        html: `
          <h2>📝 Mis tareas</h2>
          <form id="formulario">
            <label for="nueva-tarea" class="oculto">Nueva tarea</label>
            <input id="nueva-tarea" type="text" placeholder="¿Qué tienes que hacer?" autocomplete="off">
            <button type="submit">Añadir</button>
          </form>
          <div class="filtros" role="group" aria-label="Filtrar tareas">
            <button data-filtro="todas" class="activo" aria-pressed="true">Todas</button>
            <button data-filtro="pendientes" aria-pressed="false">Pendientes</button>
            <button data-filtro="hechas" aria-pressed="false">Hechas</button>
          </div>
          <ul id="tareas"></ul>
          <p>Pendientes: <strong id="pendientes">0</strong></p>`,
        css: `
          body { max-width: 420px; }
          .oculto { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
          #formulario { display: flex; gap: .5rem; }
          #nueva-tarea { flex: 1; }
          .filtros { margin: 1rem 0; display: flex; gap: .25rem; }
          .filtros .activo { background: #0769ad; color: #fff; }
          #tareas { list-style: none; padding: 0; }
          #tareas li { display: flex; justify-content: space-between; align-items: center; padding: .5rem; border-bottom: 1px solid #7acef4; }
          #tareas li.hecha span { text-decoration: line-through; color: #6b7a90; }
          .borrar { border: none; background: transparent; color: #0769ad; }`,
        js: `
          $(function () {
            const $lista = $('#tareas');
            const $entrada = $('#nueva-tarea');

            // 1. Añadir tareas al enviar el formulario

            // 2. Marcar como hecha (delegación con 'change')

            // 3. Eliminar con fadeOut (delegación con 'click')

            // 4. Actualizar el contador de pendientes

            // 5. Filtrar
          });`,
      },
      solucion: {
        html: `
          <h2>📝 Mis tareas</h2>
          <form id="formulario">
            <label for="nueva-tarea" class="oculto">Nueva tarea</label>
            <input id="nueva-tarea" type="text" placeholder="¿Qué tienes que hacer?" autocomplete="off">
            <button type="submit">Añadir</button>
          </form>
          <div class="filtros" role="group" aria-label="Filtrar tareas">
            <button data-filtro="todas" class="activo" aria-pressed="true">Todas</button>
            <button data-filtro="pendientes" aria-pressed="false">Pendientes</button>
            <button data-filtro="hechas" aria-pressed="false">Hechas</button>
          </div>
          <ul id="tareas"></ul>
          <p>Pendientes: <strong id="pendientes">0</strong></p>`,
        css: `
          body { max-width: 420px; }
          .oculto { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
          #formulario { display: flex; gap: .5rem; }
          #nueva-tarea { flex: 1; }
          .filtros { margin: 1rem 0; display: flex; gap: .25rem; }
          .filtros .activo { background: #0769ad; color: #fff; }
          #tareas { list-style: none; padding: 0; }
          #tareas li { display: flex; justify-content: space-between; align-items: center; padding: .5rem; border-bottom: 1px solid #7acef4; }
          #tareas li.hecha span { text-decoration: line-through; color: #6b7a90; }
          .borrar { border: none; background: transparent; color: #0769ad; }`,
        js: `
          $(function () {
            const $lista = $('#tareas');
            const $entrada = $('#nueva-tarea');

            function actualizarContador() {
              const pendientes = $lista.children('li').not('.hecha').length;
              $('#pendientes').text(pendientes);
            }

            function crearTarea(texto) {
              const $casilla = $('<label>').append($('<input type="checkbox">'), ' ', $('<span>').text(texto));
              const $borrar = $('<button type="button" class="borrar">✕</button>').attr('aria-label', 'Eliminar: ' + texto);

              $('<li>').append($casilla, $borrar).hide().appendTo($lista).fadeIn(300);
              actualizarContador();
            }

            // 1. Añadir tareas
            $('#formulario').on('submit', function (evento) {
              evento.preventDefault();
              const texto = $entrada.val().trim();

              if (texto === '') {
                $entrada.focus();
                return;
              }
              crearTarea(texto);
              $entrada.val('').focus();
            });

            // 2. Marcar como hecha
            $lista.on('change', 'input[type="checkbox"]', function () {
              $(this).closest('li').toggleClass('hecha', this.checked);
              actualizarContador();
            });

            // 3. Eliminar
            $lista.on('click', '.borrar', function () {
              $(this).closest('li').fadeOut(300, function () {
                $(this).remove();
                actualizarContador();
              });
            });

            // 5. Filtrar
            $('.filtros').on('click', 'button', function () {
              const filtro = $(this).data('filtro');

              $(this).addClass('activo').attr('aria-pressed', 'true')
                .siblings().removeClass('activo').attr('aria-pressed', 'false');

              $lista.children('li').each(function () {
                const hecha = $(this).hasClass('hecha');
                const visible = filtro === 'todas'
                  || (filtro === 'hechas' && hecha)
                  || (filtro === 'pendientes' && !hecha);
                $(this).toggle(visible);
              });
            });

            actualizarContador();
          });`,
      },
    },
  },
];

/**
 * CHULETA: resumen rápido de los métodos más usados.
 * Cada grupo tiene un título y filas [código, descripción].
 */
const CHULETA = [
  {
    grupo: 'Empezar',
    filas: [
      ['$(function () { ... })', 'Ejecuta el código cuando el DOM está listo.'],
      ['$("selector")', 'Selecciona elementos (como en CSS).'],
      ['$("<li>Hola</li>")', 'Crea un elemento nuevo.'],
      ['$(this)', 'Convierte el elemento actual en objeto jQuery.'],
      ['.length', 'Cuántos elementos hay en la colección.'],
    ],
  },
  {
    grupo: 'Selectores y filtros',
    filas: [
      ['#id  .clase  etiqueta', 'Selectores básicos.'],
      ['a, b', 'Varios grupos a la vez.'],
      ['padre hijo  ·  padre > hijo', 'Descendientes · hijos directos.'],
      ['a + b  ·  a ~ b', 'Hermano siguiente · todos los siguientes.'],
      [':not()  :has()  :contains()  :empty', 'Filtros de contenido.'],
      [':visible  :hidden  :checked  :disabled', 'Filtros de estado.'],
      ['.first()  .last()  .eq(n)  .even()  .odd()', 'Filtros de posición (recomendados).'],
    ],
  },
  {
    grupo: 'Contenido y atributos',
    filas: [
      ['.text()  ·  .text("...")', 'Lee o cambia el texto.'],
      ['.html()  ·  .html("...")', 'Lee o cambia el HTML.'],
      ['.val()  ·  .val("...")', 'Lee o cambia el valor de un campo.'],
      ['.attr("a")  ·  .attr("a", "v")', 'Lee o cambia un atributo.'],
      ['.prop("checked", true)', 'Propiedades verdadero/falso.'],
      ['.data("clave")', 'Lee atributos data-clave.'],
    ],
  },
  {
    grupo: 'Estilos y clases',
    filas: [
      ['.css("prop", "valor")  ·  .css({ ... })', 'Cambia estilos.'],
      ['.addClass()  .removeClass()  .toggleClass()', 'Gestiona clases.'],
      ['.hasClass("c")', '¿Tiene la clase? (true/false)'],
      ['.width()  .height()  .offset()', 'Medidas y posición.'],
    ],
  },
  {
    grupo: 'Modificar el DOM',
    filas: [
      ['.append()  .prepend()', 'Añade dentro (final · principio).'],
      ['.before()  .after()', 'Añade fuera (antes · después).'],
      ['.wrap()  .wrapInner()  .replaceWith()', 'Envuelve o reemplaza.'],
      ['.empty()  ·  .remove()', 'Vacía · elimina.'],
      ['.clone(true)', 'Copia (con eventos).'],
    ],
  },
  {
    grupo: 'Recorrer',
    filas: [
      ['.parent()  .closest("sel")', 'Subir por el árbol.'],
      ['.children()  .find("sel")', 'Bajar por el árbol.'],
      ['.siblings()  .next()  .prev()', 'Moverse entre hermanos.'],
      ['.each(function (i) { ... })', 'Recorre cada elemento.'],
    ],
  },
  {
    grupo: 'Eventos',
    filas: [
      ['.on("click", fn)', 'Escucha un evento.'],
      ['$(padre).on("click", "hijo", fn)', 'Delegación de eventos.'],
      ['.off("click")  ·  .one("click", fn)', 'Quita · solo una vez.'],
      ['evento.preventDefault()', 'Cancela la acción por defecto.'],
      ['.trigger("click")', 'Lanza un evento desde el código.'],
    ],
  },
  {
    grupo: 'Efectos',
    filas: [
      ['.hide()  .show()  .toggle()', 'Ocultar y mostrar.'],
      ['.fadeIn()  .fadeOut()  .fadeToggle()', 'Desvanecer.'],
      ['.slideUp()  .slideDown()  .slideToggle()', 'Deslizar.'],
      ['.animate({ ... }, ms)', 'Animación personalizada.'],
      ['.stop()  .delay(ms)', 'Parar · esperar.'],
    ],
  },
  {
    grupo: 'AJAX',
    filas: [
      ['$.ajax({ url, method })', 'Petición completa.'],
      ['$.getJSON(url)  ·  $.post(url, datos)', 'Atajos GET y POST.'],
      ['.done()  .fail()  .always()', 'Gestionar la respuesta.'],
      ['$.each(array, fn)', 'Recorrer un array u objeto.'],
    ],
  },
];
