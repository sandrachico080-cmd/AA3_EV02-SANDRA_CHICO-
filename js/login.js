function iniciarSesion() {
    let correoIngresado = document.getElementById("correoLogin").value;
    let claveIngresada = document.getElementById("claveLogin").value;
    let mensaje = document.getElementById("mensajeLogin");

    // Obtener usuario registrado del localStorage
    let usuarioGuardado = JSON.parse(localStorage.getItem("usuarioRegistrado"));

    if (!usuarioGuardado) {
        mensaje.textContent = "No hay usuarios registrados.";
        mensaje.style.color = "red";
        return;
    }

    // Comparar credenciales
    if (correoIngresado === usuarioGuardado.correo && claveIngresada === usuarioGuardado.password) {
        mensaje.textContent = "Inicio de sesión exitoso. Redirigiendo...";
        mensaje.style.color = "green";

        setTimeout(() => {
            window.location.href = "index.html"; // Página principal
        }, 1000);

    } else {
        mensaje.textContent = "Correo o contraseña incorrectos.";
        mensaje.style.color = "red";
    }
}
