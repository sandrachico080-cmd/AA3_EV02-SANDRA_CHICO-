const NUM_PUESTOS = 8;

function cargarPuestos() {
    const puesto = document.getElementById("puesto");
    for (let i = 1; i <= NUM_PUESTOS; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = "Puesto " + i;
        puesto.appendChild(option);
    }
}

function obtenerReservas() {
    return JSON.parse(localStorage.getItem("reservas") || "[]");
}

function guardarReservas(data) {
    localStorage.setItem("reservas", JSON.stringify(data));
}

function mostrarReservas() {
    const lista = document.getElementById("lista");
    const reservas = obtenerReservas();

    if (reservas.length === 0) {
        lista.innerHTML = "<p>No hay reservas.</p>";
        return;
    }

    lista.innerHTML = reservas.map((r, idx) => `
        <div style="border-bottom:1px solid #ddd; padding:8px 0;">
            <strong>${r.nombre}</strong> - ${r.placa}<br>
            Fecha: ${r.fecha} - ${r.hora}<br>
            Duración: ${r.duracion}h<br>
            Puesto: ${r.puesto}<br>
            <button onclick="eliminar(${idx})" 
                    style="background:#b30000;color:white;padding:6px;border:none;border-radius:6px;margin-top:6px;">
                Eliminar
            </button>
        </div>
    `).join("");
}

function reservar() {
    const nombre = document.getElementById("nombre").value.trim();
    const placa = document.getElementById("placa").value.trim();
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    const duracion = document.getElementById("duracion").value;
    const puesto = document.getElementById("puesto").value;
    const mensaje = document.getElementById("mensaje");

    if (!nombre || !placa || !fecha || !hora) {
        mensaje.textContent = "Completa todos los campos.";
        mensaje.style.color = "red";
        return;
    }

    const reservas = obtenerReservas();

    reservas.push({
        nombre,
        placa,
        fecha,
        hora,
        duracion,
        puesto
    });

    guardarReservas(reservas);
    mostrarReservas();

    mensaje.textContent = "Reserva guardada correctamente.";
    mensaje.style.color = "green";

    document.getElementById("nombre").value = "";
    document.getElementById("placa").value = "";
}

function eliminar(idx) {
    const reservas = obtenerReservas();
    reservas.splice(idx, 1);
    guardarReservas(reservas);
    mostrarReservas();
}

// Inicializar
window.onload = () => {
    cargarPuestos();
    mostrarReservas();
};
