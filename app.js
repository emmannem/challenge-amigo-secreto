// Array para guardar los nombres de los amigos
let amigos = [];

function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // Validar que solo contenga letras y espacios
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  if (!regex.test(nombre)) {
    alert("El nombre solo puede contener letras.");
    return;
  }

  amigos.push(nombre);
  mostrarAmigos();
  input.value = "";
}

function mostrarAmigos() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos disponibles para sortear.");
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const amigoSorteado = amigos[indiceAleatorio];

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;

  // Eliminar sorteado del array
  amigos.splice(indiceAleatorio, 1);
  mostrarAmigos();

  // Si ya no quedan amigos, reiniciar automáticamente
  if (amigos.length === 0) {
    alert("Todos los amigos han sido sorteados. El juego se reiniciará.");
    reiniciarJuego("🔄 El juego se reinició automáticamente");
  }
}

function reiniciarJuego(mensaje = "🔄 Juego reiniciado") {
  amigos = []; // vaciar array
  document.getElementById("listaAmigos").innerHTML = "";
  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>${mensaje}</li>`;
  document.getElementById("amigo").value = "";

  // Borrar el mensaje después de 2 segundos
  setTimeout(() => {
    resultado.innerHTML = "";
  }, 2000);
}
