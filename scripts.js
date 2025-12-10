document.addEventListener('DOMContentLoaded', function() {
    // 1. LÓGICA DEL MENÚ LATERAL (Side Menu)
    window.openNav = function() {
        document.getElementById("sideMenu").style.width = "250px";
    }

    window.closeNav = function() {
        document.getElementById("sideMenu").style.width = "0";
    }

    // 2. LÓGICA DE LOS CAROUSELES
    const carruseles = document.querySelectorAll('.carrusel');
    
    carruseles.forEach(carrusel => {
        const imagenes = carrusel.querySelectorAll('.carrusel-img');
        let indiceActual = 0;

        function mostrarImagen(indice) {
            // Oculta todas las imágenes
            imagenes.forEach(img => img.classList.remove('active'));
            // Muestra la imagen actual
            imagenes[indice].classList.add('active');
        }

        function siguienteImagen() {
            indiceActual++;
            if (indiceActual >= imagenes.length) {
                indiceActual = 0; // Vuelve al inicio
            }
            mostrarImagen(indiceActual);
        }

        // Inicia el carrusel para cada bloque con un intervalo de 4 segundos
        // Asegúrate de que solo se ejecute en la página principal (index.html)
        if (imagenes.length > 0) {
            mostrarImagen(indiceActual); // Muestra la primera imagen al cargar
            setInterval(siguienteImagen, 4000); 
        }
    });
});