var posts = [
    {
        categoria: "Recetas",
        fecha: "20 de noviembre, 2026",
        titulo: "El secreto de un buen cinnamon roll",
        resumen: "Masa suave, canela fresca y paciencia: así los hacemos.",
        texto: "Un buen roll empieza la noche anterior. Dejamos reposar la masa para que quede esponjosa y usamos canela recién molida. Se hornean hasta dorar y se glasean todavía tibios.",
        imagen: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=640&q=85"
    },
    {
        categoria: "Comunidad",
        fecha: "12 de noviembre, 2026",
        titulo: "Café de productores hondureños",
        resumen: "Conoce a las familias que cultivan el café que servimos.",
        texto: "Trabajamos con productores locales porque creemos en una comunidad con impacto positivo. Pronto compartiremos sus historias aquí.",
        imagen: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=640&q=85"
    },
    {
        categoria: "Novedades",
        fecha: "18 de octubre, 2026",
        titulo: "Nuevo menú de temporada",
        resumen: "Sabores nuevos con ingredientes de la región.",
        texto: "Llega una carta pensada para compartir, con opciones de bakery, coffee y kitchen para cualquier hora del día. Pregunta por los rolls del mes.",
        imagen: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=640&q=85"
    }
];

var contenedor = document.getElementById("posts");

posts.forEach(function (p) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "card";

    tarjeta.innerHTML =
        '<div class="card-header"><img src="' + p.imagen + '" alt="' + p.titulo + '"></div>' +
        '<div data-role="card-body">' +
        '<p class="product-category">' + p.categoria + '</p>' +
        '<h3>' + p.titulo + '</h3>' +
        '<span class="fecha">' + p.fecha + '</span>' +
        '<p>' + p.resumen + '</p>' +
        '<p class="mas">' + p.texto + '</p>' +
        '</div>' +
        '<div data-role="card-footer"><button type="button" class="leer-mas">Leer más</button></div>';

    var boton = tarjeta.querySelector("button");
    boton.addEventListener("click", function () {
        var abierta = tarjeta.classList.toggle("abierta");
        boton.textContent = abierta ? "Leer menos" : "Leer más";
    });

    contenedor.appendChild(tarjeta);
});