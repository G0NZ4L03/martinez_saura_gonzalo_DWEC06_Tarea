/*1*/ 
// Busco el elemento con id "titulo" y lo asigno a la variable titulo
let titulo =  document.getElementById("titulo"); 
// Cambio el contenido del HTML asignandole el propio texto a la variable 
titulo.textContent = "Gonzalo Martinez Saura"; 

/*2*/
// Busco el segundo elemento img con [1] y lo asigno a la variable imagen
let imagen =  document.getElementsByTagName("img")[1];
 // Cambio el contenido del src de la imagen 2, asignandole la imagen 4 
imagen.src = "noticia4.jpg"; 

/*3*/
// Busco el sexto article con [5] y lo asigno a la variable ultArticulo
let ultArticulo = document.getElementsByTagName("article")[5];
// Cambio el estilo de display a "none" para ocultarlo
ultArticulo.style.display = "none";

/*4*/
// Creo un array con todos los elementos article
let arrayArticulos = document.getElementsByTagName("article");

// Lo recorro y guardo los datos en una variable 
for (let i = 0; i < arrayArticulos.length; i++) {
let articulo = arrayArticulos[i];
// En otra variable guardo el primer div de cada article
let cabecera = articulo.getElementsByTagName("div")[0];
// Le añado el número de posición al principio del texto
cabecera.textContent =  (i + 1) + " - " + cabecera.textContent;
}

/*5*/
// Creo un array con todos los elementos article
let arrayArticulos2 = document.getElementsByTagName("article");

// Lo recorro y guardo los datos en una variable 
for (let i = 0; i < arrayArticulos2.length; i++) {
let articulo = arrayArticulos2[i];
// En otra variable guardo el primer div de cada article
let cabecera = articulo.getElementsByTagName("div")[0];
// Le añado el la clase "cabecera" y se le aplica el estilo automaticamente
cabecera.classList.add("cabecera");
}

/*6*/
// Creo un array con todos los elementos article
let arrayArticulos3 = document.getElementsByTagName("article");

// Lo recorro y guardo los datos en una variable 
for (let i = 0; i < arrayArticulos3.length; i++) {
let articulo = arrayArticulos3[i];
// Guardo en texto el contenido de la clase "cuerpo" de cada article
let texto = articulo.querySelector(".cuerpo");
// Creo la orden de reemplazo de texto exacto por las siglas en cuanto lo encuentre
    let nuevoTexto = texto.textContent.replace("Servicio Murciano de Salud", "S.M.S");
    // Aplico el cambio de palabras en el texto del html
    texto.textContent = nuevoTexto;
}