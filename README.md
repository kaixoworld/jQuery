# Apuntes interactivos de jQuery

Web de apuntes para aprender y practicar **jQuery desde cero** (2.º de DAW). Cada lección tiene una explicación corta, ejemplos con un **editor en vivo** (HTML, CSS y JS, con consola) y un **reto** con pista y solución.

## Contenido

1. ¿Qué es jQuery?
2. `$(document).ready()` y la función `$()`
3. Selectores básicos y múltiples
4. Selectores jerárquicos
5. Filtros: posición, contenido y estado
6. Leer y cambiar contenido y atributos
7. Estilos, clases y medidas
8. Modificar el DOM I: añadir y mover
9. Modificar el DOM II: envolver, reemplazar, eliminar y clonar
10. Eventos
11. Efectos y animaciones
12. Recorrer el DOM, `each()` y encadenamiento
13. AJAX con jQuery
14. Proyecto final: lista de tareas

Además: una **chuleta** con los métodos más usados y un **patio de juegos** con un editor libre.

## Publicarla en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo, `apuntes-jquery`).
2. Sube todos los archivos de esta carpeta a la rama `main` (incluido el archivo oculto `.nojekyll`).
3. En el repositorio, ve a **Settings → Pages**.
4. En **Source**, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
5. En un par de minutos estará disponible en `https://TU-USUARIO.github.io/apuntes-jquery/`.

Desde la terminal:

```bash
git init
git add .
git commit -m "Apuntes interactivos de jQuery"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/apuntes-jquery.git
git push -u origin main
```

## Estructura

```text
index.html          → estructura de la página
css/entrada.css     → fuente de Tailwind CSS (colores del logo de jQuery y estilos del contenido)
css/estilos.css     → CSS ya compilado que usa la web (no lo edites a mano)
js/utilidades.js    → funciones de ayuda
js/editor.js        → editor en vivo (pestañas, resultado y consola)
js/lecciones.js     → TODO el contenido: lecciones, retos y chuleta
js/app.js           → menú, rutas y progreso
```

## Estilos con Tailwind CSS

La web usa **Tailwind CSS 4** ya compilado en `css/estilos.css`, así que no necesita nada más para funcionar en GitHub Pages.

Si añades o cambias clases de Tailwind (en `index.html`, en `js/` o en `css/entrada.css`), vuelve a generar el CSS desde la carpeta del proyecto:

```bash
npx @tailwindcss/cli -i css/entrada.css -o css/estilos.css --minify
```

Los colores propios están en `css/entrada.css` dentro de `@theme` (`jq-azul`, `jq-cielo`, `jq-marino`…) y se usan como cualquier color de Tailwind: `bg-jq-azul`, `text-jq-marino`, `border-jq-borde`.

## Añadir o modificar lecciones

Todo el contenido está en `js/lecciones.js`. Cada lección es un objeto con `id`, `titulo`, `resumen`, `secciones` (con un `ejemplo` opcional) y `reto` (`enunciado`, `pista`, `inicial` y `solucion`). Copia una lección, cambia los textos y aparecerá sola en el menú.

## Notas

- jQuery 3.7.1 se carga desde el CDN oficial dentro de cada editor, así que hace falta conexión a Internet.
- El progreso, el código de los retos y el del patio de juegos se guardan en el navegador de cada estudiante (`localStorage`).
- Accesibilidad: navegación por teclado, enlace para saltar al contenido, pestañas con ARIA y respeto a `prefers-reduced-motion`. Dentro del editor, `Tab` escribe espacios; para salir, `Esc` y después `Tab`. `Ctrl` + `Enter` ejecuta el código.
