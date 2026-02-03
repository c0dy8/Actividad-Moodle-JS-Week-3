// TASK 2 - Selección del DOM
const input = document.getElementById("inputNota");
const boton = document.getElementById("btnAgregar");
const lista = document.querySelector("#listaNotas");

console.log("Input:", input);
console.log("Botón:", boton);
console.log("Lista:", lista);

// TASK 5 - Local Storage
let notas = [];

function cargarNotas() {
    const notasGuardadas = localStorage.getItem("notas");

    if (notasGuardadas) {
        notas = JSON.parse(notasGuardadas);

        notas.forEach(nota => {
            agregarNotaAlDOM(nota);
        });

        console.log(`Se cargaron ${notas.length} notas desde Local Storage`);
    }
}

function guardarNotas() {
    localStorage.setItem("notas", JSON.stringify(notas));
    console.log("Notas guardadas en Local Storage");
}

// TASK 3 - Agregar notas
function agregarNota() {
    const texto = input.value.trim();

    if (texto === "") {
        alert("Por favor escribe una nota");
        return;
    }

    notas.push(texto);

    agregarNotaAlDOM(texto);

    guardarNotas();

    input.value = "";
    input.focus();

    console.log("Nota agregada:", texto);
}

function agregarNotaAlDOM(texto) {

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.textContent = texto;

    const botonEliminar = document.createElement("button");
    botonEliminar.className = "btn btn-danger btn-sm";
    botonEliminar.textContent = "Eliminar";

    // TASK 4 - Eliminar notas
    botonEliminar.addEventListener("click", function () {

        lista.removeChild(li);

        notas = notas.filter(n => n !== texto);

        guardarNotas();

        console.log("Nota eliminada:", texto);
    });

    li.appendChild(botonEliminar);
    lista.appendChild(li);
}

boton.addEventListener("click", agregarNota);

cargarNotas();
