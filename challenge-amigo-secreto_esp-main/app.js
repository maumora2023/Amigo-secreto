let amigos = [];
let juegoIniciado = false;

function agregarAmigo() {
  // Capturar el valor del campo de entrada
  let inputNombre = document.getElementById("amigo").value;

  // Validar la entrada
  if (inputNombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // Actualizar el array de amigos
  amigos.push(inputNombre);

  // Limpiar el campo de entrada
  document.getElementById("amigo").value = "";

  // Actualizar la lista de amigos en la página
  actualizarListaAmigos();
}
  // actualiza lista de amigos
function actualizarListaAmigos() {
  let listaAmigos = document.getElementById("listaAmigos");
  listaAmigos.innerHTML = "";
  amigos.forEach((amigo) => {
    listaAmigos.innerHTML += `<li>${amigo}</li>`;
  });
}

function sortearAmigo() {
  // Validar que haya amigos disponibles
  if (amigos.length === 0) {
    alert("No hay amigos disponibles para sortear.");
    return;
  }

  // Ocultar la lista de amigos
  document.getElementById("listaAmigos").style.display = "none";

  // Generar un índice aleatorio
  let indiceAleatorio = Math.floor(Math.random() * amigos.length);

  // Obtener el nombre sorteado
  let amigoSorteado = amigos[indiceAleatorio];

  // Mostrar el resultado
  document.getElementById("resultado").innerHTML = `El amigo secreto es: ${amigoSorteado}`;

  // Eliminar el amigo sorteado de la lista
  amigos.splice(indiceAleatorio, 1);

  // Verificar si el juego ha terminado
  if (amigos.length === 0) {
    setTimeout(function() {
      document.getElementById("resultado").innerHTML = `Juego Terminado!`;
      setTimeout(function() {
        reiniciarJuego();
      }, 2000);
    }, 2000);
  }
}
// inicia el juego
function iniciarJuego() {
  juegoIniciado = true;
  document.getElementById("listaAmigos").style.display = "none";
  sortearAmigo();
}
// reinicia el juego
function reiniciarJuego() {
  amigos = [];
  juegoIniciado = false;
  document.getElementById("listaAmigos").style.display = "block";
  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").innerHTML = "";
}