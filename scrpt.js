function saludarUsuario() {
  const nombre = document.getElementById("nombre").value;
  const apellido = document.getElementById("apellido").value;
  const saludo = `¡Hola ${nombre} ${apellido}, bienvenido a tu sitio web!`;
  document.getElementById("saludoUsuario").textContent = saludo;
}

function verificarEdad() {
  const edad = parseInt(document.getElementById("edad").value);
  const mensaje = edad > 20 ? "Eres mayor de 20 años." : "Eres menor o igual a 20 años.";
  document.getElementById("mensajeEdad").textContent = mensaje;
}

function calcular(tipo) {
  const num1 = parseFloat(prompt("Ingrese el primer número:"));
  const num2 = parseFloat(prompt("Ingrese el segundo número:"));
  let resultado;

  switch (tipo) {
    case 'suma':
      resultado = num1 + num2;
      break;
    case 'division':
      resultado = num2 !== 0 ? num1 / num2 : "Error: división por cero";
      break;
    case 'promedio':
      resultado = (num1 + num2) / 2;
      break;
  }

  alert(`El resultado de la ${tipo} es: ${resultado}`);
}
