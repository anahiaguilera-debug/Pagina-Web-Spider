// 1. Forzar a que la sesión se borre APENAS se cargue o refresque la página
window.onload = function() {
    // Esto borra cualquier recuerdo del login anterior para que no se lo salte
    localStorage.removeItem("sesionActiva"); 
    localStorage.removeItem("usuario");
    // (Si en tu código usaste otro nombre para la variable del login, 
    // cambia "sesionActiva" por el nombre que tú le pusiste).

    // 2. Asegurarnos de que el contenedor del Login se MUESTRE y el del Index se OCULTE
    // Aquí debes usar los IDs exactos que tengan tus contenedores en el index.html
    document.getElementById("contenedor-login").style.display = "block"; // Muestra el login
    document.getElementById("contenedor-principal").style.display = "none"; // Oculta el resto de la página
};