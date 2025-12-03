const API = "http://localhost:5000";

document.getElementById("btnActualizar").addEventListener("click", async () => {
    const correoActual = document.getElementById("correoActual").value.trim();
    const nuevoNombre = document.getElementById("nuevoNombre").value.trim();
    const nuevoCorreo = document.getElementById("nuevoCorreo").value.trim();
    const msg = document.getElementById("msg");

    if (!correoActual || !nuevoNombre || !nuevoCorreo) {
        msg.style.color = "red";
        msg.innerText = "Todos los campos son obligatorios";
        return;
    }

    const res = await fetch(API + "/actualizar", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            correo_actual: correoActual,
            nombre: nuevoNombre,
            correo: nuevoCorreo
        })
    });

    const data = await res.json();

    if (res.ok) {
        msg.style.color = "green";
        msg.innerText = "Información actualizada correctamente";
    } else {
        msg.style.color = "red";
        msg.innerText = data.mensaje || "Error al actualizar";
    }
});
