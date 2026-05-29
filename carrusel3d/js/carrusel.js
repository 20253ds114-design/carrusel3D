var imagenes = [
    "img/Cuelllo.png",
    "img/Marino.jpg",
    "img/TREX.jpg",
    "img/Trycep.jpg",
    "img/volador.jpg"
]
var i = 0;

document.getElementById("siguiente").addEventListener("click", ()=> {
    if (i < 4) {i++;}
    document.getElementById("carrusel").setAttribute("src", imagenes[i]);
});

document.getElementById("Anterior").addEventListener("click", ()=> {
    if(i>0){i--;}
    document.getElementById("carrusel").setAttribute("src", imagenes[i]);
});
