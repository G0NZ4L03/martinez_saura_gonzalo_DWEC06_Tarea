
// Creo el div y los campos y botones
let bloqueEntrada = document.createElement('div');
bloqueEntrada.classList.add(`entrada`);

//Creo los campos de texto
let casillaNombre = document.createElement('input');
casillaNombre.placeholder = "Nombre"; // Escribo dentro del box
casillaNombre.classList.add(`inputs`);

let casillaApellido = document.createElement('input');
casillaApellido.placeholder = "Apellidos"; // Escribo dentro del box
casillaApellido.classList.add(`inputs`);

// Creo los botones
let btnAñadir = document.createElement('button');
btnAñadir.textContent = "Añadir"
btnAñadir.classList.add(`btns`);

let btnEliminar = document.createElement('button');
btnEliminar.textContent = "Eliminar"
btnEliminar.classList.add(`btns`);



// Zona para mensajes
let msj = document.createElement('p');
msj.classList.add(`mensajes`);



// Creo el div de las listas
let bloqueResultado = document.createElement('div');
bloqueResultado.classList.add(`resultado`);

//Creo las columnas
let columnaNombre = document.createElement('ul');
columnaNombre.classList.add(`nombre`);
columnaNombre.textContent = "Nombre";

let columnaApellido = document.createElement('ul');
columnaApellido.textContent = "Apellidos";
columnaApellido.classList.add(`apellidos`);

// Cargo todos los elementos en  los divs
bloqueEntrada.append(casillaNombre);
bloqueEntrada.append(casillaApellido);
bloqueEntrada.append(btnAñadir);
bloqueEntrada.append(btnEliminar);
bloqueEntrada.append(msj);
bloqueResultado.append(columnaNombre);
bloqueResultado.append(columnaApellido);

btnAñadir.onclick = añadirPersona;
btnEliminar.onclick = eliminarPersona;

function añadirPersona() {

    // Compruebo que los campos no estan vacios
    if (!casillaNombre.value == "" && !casillaApellido.value == "") {

        let nombreBuscar = casillaNombre.value;
        let listadoNombres = columnaNombre.children;

        let nombreExiste = false;

        // Recorro la lista para comprobar si existe el nombre
        for (let i = 0; i < listadoNombres.length; i++) {
            if (listadoNombres[i].textContent === nombreBuscar) {
                nombreExiste = true;
            }
        }

        // Si lo encuentro mando un mensaje de error
        if (nombreExiste === true) {
            msj.textContent = "Ya hay una persona con ese nombre*";
        } else {
            msj.textContent = "";

            //Sino lo añado
            let nombreCampo = document.createElement('li');
            nombreCampo.classList.add('listaNombre');
            nombreCampo.textContent = casillaNombre.value;
            columnaNombre.append(nombreCampo);

            let apellidoCampo = document.createElement('li');
            apellidoCampo.classList.add('listaApellido');
            apellidoCampo.textContent = casillaApellido.value;
            columnaApellido.append(apellidoCampo);
        }

    } else {
        msj.textContent = "Rellena ambas casillas para añadir a la persona";
    }
}

function eliminarPersona() {

    let nombreBuscar = casillaNombre.value;
    let listadoNombres = columnaNombre.children;
    let listadoApellido = columnaApellido.children;

    // Compruebo que los campos no estan vacios
    if (!casillaNombre.value == "" && !casillaApellido.value == "") {
        
        let nombreExiste = false;

        // Recorro la lista para comprobar si existe el nombre y lo borro
        for (let i = 0; i < listadoNombres.length; i++) {
            if (listadoNombres[i].textContent === nombreBuscar) {
                msj.textContent = "";
                nombreExiste = true;
                listadoNombres[i].remove();
                listadoApellido[i].remove();
            }
        }
        //sino envio mensaje de error
        if (nombreExiste === false) {
            msj.textContent = "No eciste ninguna persona con ese nombre"
        }
    }
    else {
        msj.textContent = "Rellena ambas casillas para eliminar a esa persona";
    }
}

document.body.append(bloqueEntrada); // Pinto el bloque en el html
document.body.append(bloqueResultado); // Pinto el bloque en el html
