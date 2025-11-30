/*1*/

// Creo el div y el h1 dentro
let bloqueTitulo = document.createElement('div');
bloqueTitulo.classList.add(`cabecera`);
let titulo = document.createElement('h1');
titulo.textContent = "Gonzalo Martinez Saura"; // Escribo mi nombre en el h1
bloqueTitulo.append(titulo); // Pinto el texto en el bloque

document.body.append(bloqueTitulo); // Pinto el bloque en el html

/*2 y 3*/

// Creo el otro bloque para el cuerpo 
let cuerpo = document.createElement('div');
cuerpo.classList.add('cuerpo');

// Rescato los articulos de la BBDD de datos.js y los guardo en la variable
let articulos = datos;

// Creo tantos elementos como objetos tiene el array de datos
for (let i = 0; i < datos.length; i++) {

let box = document.createElement("div");
    box.classList.add('articulo'); //Creo el cuadrado donde poner cada articulo

    //Muestro los nombres
    let nombre = document.createElement("h4");
    nombre.classList.add('nombre');
    nombre.textContent = datos[i].nombre;

    //Muestro la descripcion
    let descripcion = document.createElement("p");
    descripcion.classList.add('descripcion');
    descripcion.textContent = datos[i].descripcion;

    //Muestro el precio
    let precio = document.createElement("p");
    precio.classList.add('precio');
    precio.textContent = datos[i].precio;

    //Muestro la imagen
    let imagen = document.createElement("img");
    imagen.classList.add('imagen');
    imagen.src = datos[i].imagen;

    // Pinto los elementos en el cuerpo
    box.append(nombre);
    box.append(descripcion);
    box.append(precio);
    box.append(imagen);

    cuerpo.append(box);
}

document.body.append(cuerpo); // Pinto el cuerpo en el html

/*4*/

//Clases añadidas sobre la marca, el resto del estilo esta en el archivo CSS