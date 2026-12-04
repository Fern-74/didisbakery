
document.addEventListener("DOMContentLoaded", function () {
    const carrusel = document.querySelector(".carrusel");
    const cinta = document.querySelector(".carrusel .cinta");

    if (!carrusel || !cinta) return;
    const slides = Array.from(cinta.querySelectorAll(".slide"));
    if (slides.length <= 1) return;
    let indiceActual = 0;
    function mostrarSlide(indice) {
        indiceActual = (indice + slides.length) % slides.length;
        cinta.style.transform = `translateX(-${indiceActual * 100}%)`;
    }
    mostrarSlide(indiceActual);

    setInterval(function () {
        mostrarSlide(indiceActual + 1);
    }, 5000);
});
