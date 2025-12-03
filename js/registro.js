function registrarUsuario() {
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let password = document.getElementById("password").value;

    if (nombre === "" || correo === "" || password === "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    let usuario = {
        nombre: nombre,
        correo: correo,
        password: password
    };

    // Guardar usuario en localStorage
    localStorage.setItem("usuarioRegistrado", JSON.stringify(usuario));

    alert("Usuario registrado con éxito");

    // Redirigir al login
    window.location.href = "login.html";
}
