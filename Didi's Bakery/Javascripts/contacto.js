var form = document.getElementById("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    var nombre = document.getElementById("nombre").value.trim();
    var motivo = document.getElementById("motivo").value;
    var mensaje = document.getElementById("mensaje").value.trim();
    var ok = true;