# Juego de sumas

[Haz clic para ver una demo de la app](https://singulars2022.github.io/math-addition-app-project/).

Practica JavaScript, eventos y formularios con un juego que genera dos números aleatorios. La versión publicada en GitHub Pages se despliega desde la rama `solution`. El HTML y el CSS están preparados; completa `app.js`.

## Qué debe hacer

1. Generar dos números enteros aleatorios entre 0 y 10.
2. Mostrar cada número en su `input` correspondiente: `#primary-number` y `#secondary-number`.
3. Escuchar el envío del formulario `#addition-form` y evitar que la página se recargue.
4. Leer la respuesta escrita en `#guess` y compararla con la suma de los dos números.
5. Mostrar en `#message` si la respuesta es correcta o cuál era el resultado correcto.

## Pistas

Recupera el formulario, los tres campos y el mensaje con `document.querySelector()`. Asocia el evento `submit` al **formulario**, no el evento `click` al botón:

```js
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // Evita el envío normal y la recarga.
  // Lee la respuesta, comprueba la suma y actualiza el mensaje.
});
```

El valor de un `<input>` se lee con `.value` y llega como texto, incluso si es `type="number"`. Puedes convertirlo con `Number()` antes de compararlo. Para mostrar los números generados usa también `.value`; para escribir el mensaje, usa `.textContent`.

Prueba una respuesta correcta, una incorrecta y el envío con la tecla Enter.

## Ayuda con IA

Antes de preguntar a ChatGPT, copia y pega **todo** el contenido de [PROMPT-PARA-IA.md](PROMPT-PARA-IA.md). Te guiará con pistas sin entregarte la solución.

## Créditos

Adaptado del [Math Addition App Project de JS Beginners](https://github.com/js-beginners/math-addition-app-project).
