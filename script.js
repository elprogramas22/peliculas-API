const apiURL = "https://68c8a0a25d8d9f514735d55e.mockapi.io/usuario/movies"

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

function getData(){
    fetch(apiURL)
    .then(respuesta => respuesta.json())
    .then (data => console.log(data))
}