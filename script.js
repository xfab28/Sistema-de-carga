"use strict";

let contador = 0;

const publicaciones = document.querySelector(".publicaciones");

const crearPublicaciones = (nombre, contenido) => {
    const publicacion = document.createElement("div");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    const comentarios = document.createElement("div");
    const inputText = document.createElement("input");
    const inputButton = document.createElement("input");

    publicacion.classList.add("publicacion");
    comentarios.classList.add("comentarios");

    inputText.setAttribute("placeholder", "Introduce un comentario");
    inputText.type = "text";

    inputButton.type = "button";
    inputButton.value = "Enviar";

    comentarios.appendChild(inputText);
    comentarios.appendChild(inputButton);

    h3.textContent = nombre;
    p.textContent = contenido;

    publicacion.appendChild(h3);
    publicacion.appendChild(p);
    publicacion.appendChild(comentarios);

    return publicacion;
};

const cargarMasPublicaciones = entry => {
    if (entry[0].isIntersecting) cargarPublicaciones(3);
};

const observer = new IntersectionObserver(cargarMasPublicaciones);

const cargarPublicaciones = async num => {
    const request = await fetch("informacion.txt");
    const requestJSON = await request.json();
    const content = await requestJSON.publis;
    const fragmento = document.createDocumentFragment();
    for (let i = 0; i < num; i++) {
        if (content[contador] != undefined) {
            const newPubli = crearPublicaciones(await content[contador].nombre, await content[contador].contenido);
            fragmento.appendChild(newPubli);
            contador++;
            if (i == num-1) observer.observe(newPubli);
        } else {
            if (publicaciones.lastElementChild.id !== "mensaje") {
                const h3 = document.createElement("h3");
                h3.textContent = "No hay más publicaciones";
                h3.id = "mensaje";
                fragmento.appendChild(h3);
                publicaciones.appendChild(fragmento);
                break;
            }
        }
    }
    publicaciones.appendChild(fragmento);
};

cargarPublicaciones(1);