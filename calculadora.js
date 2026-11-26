// hecho por Sergio
// operaciones basicas

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b == 0) {
    return "No se puede dividir entre cero";
  }

  return a / b;
}

function modul(a, b) {
  if (b == 0) {
    return "No se puede dividir entre cero";
  }
  return a % b;
}
