
document.addEventListener("DOMContentLoaded", function () {
    const carrusel = document.querySelector(".carrusel");
    const cinta = document.querySelector(".carrusel .cinta");

    if (!carrusel || !cinta) return;
    const slides = Array.from(cinta.querySelectorAll(".slide"));
    if (slides.length <= 1) return;
    let indiceActual = 0;
    let temporizador = null;

    // Controles opcionales (solo existen en la galería de fotos)
    const btnPrev = carrusel.querySelector(".carrusel-prev");
    const btnNext = carrusel.querySelector(".carrusel-next");
    const contenedorPuntos = carrusel.querySelector(".carrusel-puntos");
    let puntos = [];

    function mostrarSlide(indice) {
        indiceActual = (indice + slides.length) % slides.length;
        cinta.style.transform = `translateX(-${indiceActual * 100}%)`;

        puntos.forEach(function (punto, i) {
            punto.classList.toggle("activo", i === indiceActual);
        });
    }

    function iniciarAuto() {
        temporizador = setInterval(function () {
            mostrarSlide(indiceActual + 1);
        }, 5000);
    }

    function reiniciarAuto() {
        clearInterval(temporizador);
        iniciarAuto();
    }

    // Puntos de abajo: uno por cada slide
    if (contenedorPuntos) {
        puntos = slides.map(function (slide, i) {
            const punto = document.createElement("button");
            punto.type = "button";
            punto.setAttribute("aria-label", "Ir a la foto " + (i + 1));
            punto.addEventListener("click", function () {
                mostrarSlide(i);
                reiniciarAuto();
            });
            contenedorPuntos.appendChild(punto);
            return punto;
        });
    }

    // Botones de los lados
    if (btnPrev) {
        btnPrev.addEventListener("click", function () {
            mostrarSlide(indiceActual - 1);
            reiniciarAuto();
        });
    }

    if (btnNext) {
        btnNext.addEventListener("click", function () {
            mostrarSlide(indiceActual + 1);
            reiniciarAuto();
        });
    }

    mostrarSlide(indiceActual);
    iniciarAuto();
});
