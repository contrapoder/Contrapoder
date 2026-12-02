// Mensaje de bienvenida en la consola

console.log("Bienvenidos a CONTRAPODER");
console.log("Imágenes y sonidos de la frontera");

// Efecto visual de los botones

const botones = document.querySelectorAll(".boton");

botones.forEach((boton) => {

    boton.addEventListener("click", () => {
        console.log("Red social seleccionada: " +
        boton.innerText.trim());
    });

});