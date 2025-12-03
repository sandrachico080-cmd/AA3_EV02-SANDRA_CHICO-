// Array para guardar usuarios
let usuarios = [];

// ------- Registro -------
const registroForm = document.getElementById("registroForm");
if (registroForm) {
    const lista = document.getElementById("usuariosRegistrados");
    registroForm.addEventListener("submit", function(e){
        e.preventDefault();
        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;

        // Guardar usuario
        usuarios.push({ nombre, correo });
        registroForm.reset();
        mostrarUsuarios(lista);
    });
}

function mostrarUsuarios(lista){
    lista.innerHTML = "";
    usuarios.forEach((usuario, index) => {
        const li = document.createElement("li");
        li.textContent = `${index+1}. ${usuario.nombre} - ${usuario.correo}`;
        lista.appendChild(li);
    });
}

// ------- Inicio de sesión -------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    const lista = document.getElementById("usuariosRegistrados");
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();
        const correo = document.getElementById("loginCorreo").value;
        const usuario = usuarios.find(u => u.correo === correo);
        if(usuario){
            alert(`Bienvenido, ${usuario.nombre}`);
            mostrarUsuarios(lista);
        } else {
            alert("Usuario no registrado");
        }
        loginForm.reset();
    });
}
