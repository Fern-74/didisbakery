var posts = [
    {
        categoria: "Detrás de cámaras",
        fecha: "5 de diciembre, 2026",
        titulo: "Un día en la panadería",
        resumen: "Antes de que salga el sol, ya hay masa reposando y el horno encendido.",
        texto: "Nuestro día empieza de madrugada. Primero se prepara el horno y se pesan los ingredientes, luego se amasa y se da forma al pan. Mientras se hornea, el aroma llena todo el lugar. Cuando sale la primera charola, revisamos cada pieza y la dejamos enfriar para que llegue fresca a tu mesa.",
        imagen: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85"
    },
    {
        categoria: "Detrás de cámaras",
        fecha: "28 de noviembre, 2026",
        titulo: "El tiempo que hace la diferencia: fermentación",
        resumen: "Un buen pan no se apura: la masa necesita descansar.",
        texto: "La fermentación es el secreto de un pan esponjoso y con sabor. Dejamos reposar la masa varias horas para que desarrolle aroma y una miga suave. Es un proceso lento, pero se nota en cada bocado.",
        imagen: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=800&q=85"
    },
    {
        categoria: "Detrás de cámaras",
        fecha: "20 de noviembre, 2026",
        titulo: "Conoce al equipo de Didis",
        resumen: "Las personas que hacen posible cada pedido.",
        texto: "Didis es un trabajo en equipo. Hay quien se encarga de la masa y el horneado, quien decora y empaca con cuidado, y quien atiende tus mensajes y coordina las entregas. Cada persona pone su cariño para que tu pedido llegue como debe.",
        imagen: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=85"
    },
    {
        categoria: "Nuestra historia",
        fecha: "10 de noviembre, 2026",
        titulo: "Así nació Didis",
        resumen: "Una idea sencilla: compartir algo rico y hacer una pausa.",
        texto: "Didis nació en La Ceiba con las ganas de crear una panadería que acompañara los momentos cotidianos. Empezamos con pocos productos y mucho cariño, y desde entonces seguimos creciendo gracias a quienes nos eligen para compartir.",
        imagen: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=85"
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