function cambiarEmocion() {

    const emociones = [
        "😊 Estoy feliz de ayudarte",
        "🤔 Estoy pensando en una actividad",
        "🎉 Estoy emocionado por aprender",
        "😎 Estoy listo para trabajar",
        "💜 Estoy orgulloso de tus avances",
        "🚀 ¡Vamos a aprender juntos!"
    ];

    const numero = Math.floor(Math.random() * emociones.length);

    document.getElementById("emocionSpider").innerHTML = emociones[numero];
}

function iniciarSesion() {

    let correo = document.getElementById("correo").value;
    let clave = document.getElementById("clave").value;

    if (correo.trim() !== "" && clave.trim() !== "") {

        localStorage.setItem("sesionSpider", "activa");

        document.getElementById("login").style.display = "none";
        document.getElementById("contenido").style.display = "block";

    } else {

        document.getElementById("mensaje").innerHTML =
        "⚠️ Ingresa un correo y una contraseña";

    }
}
window.onload = function() {

    if(localStorage.getItem("sesionSpider") === "activa") {

        document.getElementById("login").style.display = "none";
        document.getElementById("contenido").style.display = "block";

    }

}
