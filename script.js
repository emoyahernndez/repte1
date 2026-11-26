// script.js - hecho por Kevin
// pide los numeros y calcula.

function calcular() {
  let num1 = parseFloat(prompt("Primer numero:"));
  let op = prompt("Operacion (+, -, *, /, %):");
  let num2 = parseFloat(prompt("Segundo numero:"));

  console.log("numeros:", num1, num2);
  console.log("operacion:", op);

  if (isNaN(num1) || isNaN(num2)) {
    return;
  }

  let resultado;

  if (op == "+") {
    resultado = sumar(num1, num2);
  } else if (op == "-") {
    resultado = restar(num1, num2);
  } else if (op == "*") {
    resultado = multiplicar(num1, num2);
  } else if (op == "/") {
    resultado = dividir(num1, num2);
  } else if (op == "%") {
    resultado = modul(num1, num2);
  } else {
    resultado = "Operador no valido";
  }

  console.log("resultado:", resultado);
}
