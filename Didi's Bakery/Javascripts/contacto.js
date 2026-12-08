var form = document.getElementById("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    var nombre = document.getElementById("nombre").value.trim();
    var motivo = document.getElementById("motivo").value;
    var mensaje = document.getElementById("mensaje").value.trim();
    var ok = true;

    if (nombre.length < 2) {
        document.getElementById("e-nombre").textContent = "Escribe tu nombre.";
        ok = false;
    } else {
        document.getElementById("e-nombre").textContent = "";
    }

    if (mensaje.length < 5) {
        document.getElementById("e-mensaje").textContent = "Escribe tu mensaje.";
        ok = false;
    } else {
        document.getElementById("e-mensaje").textContent = "";
    }

    if (!ok) return;

    var texto = "Hola Didis, soy " + nombre + ".\nMotivo: " + motivo + "\n\n" + mensaje;
    window.location.href = linkWhatsapp(texto);
});