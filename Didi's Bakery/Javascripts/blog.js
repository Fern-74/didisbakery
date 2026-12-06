document.querySelectorAll('.post button').forEach(function (boton) {
    boton.addEventListener('click', function () {
        var post = boton.closest('.post');
        var abierto = post.classList.toggle('abierto');
        boton.textContent = abierto ? 'Leer menos' : 'Leer más';
    });
});
