const apiURL = "https://68d46fe2214be68f8c694248.mockapi.io/movies"

document.getElementById("buscador").addEventListener("click", () =>{
    const pelicula ={
        name: document.getElementById("nombre").value,
        año: document.getElementById("año").value,
        genero: document.getElementById("genero").value,
        director: document.getElementById("director").value,
        imagen: document.getElementById("imagen").value
    }
    fetch(apiURL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(pelicula)
    });
    mostrarImagen(pelicula);
    alert("Pelicula agregada exitosamente")
})

function mostrarImagen(pelicula) {
    const contenedor = document.getElementById("contenedor-imagen");
    const card = document.createElement("div");
    card.className = "pelicula-card";
    card.innerHTML = `
        <img src="${pelicula.imagen}" alt="Imagen de la película">
        <div>
            <strong>Nombre:</strong> ${pelicula.name} <br>
            <strong>Año:</strong> ${pelicula.año} <br>
            <strong>Género:</strong> ${pelicula.genero} <br>
            <strong>Director:</strong> ${pelicula.director}
        </div>
    `;
    contenedor.appendChild(card);
}

window.addEventListener("DOMContentLoaded", getData);

function getData(){
    fetch(apiURL)
    .then(respuesta => respuesta.json())
    .then (data => {
        const contenedor = document.getElementById("contenedor-imagen");
        contenedor.innerHTML = "";
        data.forEach(pelicula => mostrarImagen(pelicula));
    });
}