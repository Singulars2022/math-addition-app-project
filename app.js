let firstNumber = Math.floor(Math.random() * 11);
let secondNumber = Math.floor(Math.random() * 11);

let formulario = document.querySelector("#addition-form");
let primaryNumber = document.querySelector("#primary-number");
let secondaryNumber = document.querySelector("#secondary-number");
let guess = document.querySelector("#guess");
let message = document.querySelector("#message");

primaryNumber.value = firstNumber;
secondaryNumber.value = secondNumber;

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    let total = firstNumber + secondNumber;
    let answer = Number(guess.value);

    if (answer === total) {
        message.textContent = "¡La suma es correcta!";
    } else {
        message.textContent = `La suma es incorrecta. La suma correcta era ${total}`;
    }
});
