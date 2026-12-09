var WHATSAPP = "50488863774";

function linkWhatsapp(texto) {
return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
}

document.querySelectorAll(".wa-boton").forEach(function (b) {
b.href = linkWhatsapp(b.getAttribute("data-mensaje") || "Hola Didis");
b.target = "_blank";
b.rel = "noopener";
});

var flot = document.createElement("a");
flot.className = "wa-flotante";
flot.href = linkWhatsapp("Hola Didis, quiero hacer una consulta.");
flot.target = "_blank";
flot.rel = "noopener";
flot.textContent = "WhatsApp";
document.body.appendChild(flot);