function generarFrase() {
  const frases = [
    "«Cada niño aprende a su propio ritmo y brilla con su propia luz.» 🌟",
    "«La inclusión no es traer a las personas a un mundo ya hecho, es cambiar el mundo.» 🤝",
    "«Con paciencia y amor, cada pequeño logro se convierte en un gran paso.» 🚀",
    "«La robótica nos une. ¡Hoy será un gran día de juego y aprendizaje!» 🤖",
    "«Tu dedicación como educadora transforma vidas todos los días. 🧡»"
  ];
  
  // Elige una frase al azar de la lista
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
  
  // La muestra en la pantalla dentro del elemento con id="frase-display"
  document.getElementById("frase-display").innerHTML = fraseAleatoria;
} 

// --- FUNCIÓN PARA QUE LA ARAÑITA HABLE ---
function hablarArañita() {
  const mensajesArañita = [
    "¡Buen trabajo! 🌟",
    "¡Recuerda usar apoyos visuales hoy! 🧩",
    "¡Las luces del robot calman la ansiedad! 🤖",
    "¡Cada avance cuenta, por más pequeño que sea! 🚀",
    "¡Eres una súper educadora! 👩‍🏫🧡",
    "¿Ya entregaste las medallas de hoy? 🏅",
    "¡Mucho éxito en la jornada! ☀️"
  ];

  // Elige un mensaje al azar
  const mensajeAleatorio = mensajesArañita[Math.floor(Math.random() * mensajesArañita.length)];

  // Cambia el texto de la burbuja flotante
  document.getElementById("burbuja-arañita").innerHTML = mensajeAleatorio;
}