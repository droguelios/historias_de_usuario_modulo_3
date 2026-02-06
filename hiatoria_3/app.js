const inputNota = document.getElementById("inputNota");
const btnAgregar = document.getElementById("btnAgregar");
const listaNotas = document.querySelector("#listaNotas");

console.log("Input:", inputNota);
console.log("Botón:", btnAgregar);
console.log("Lista:", listaNotas);

let notas = [];

function cargarNotas() {
    const notasGuardadas = localStorage.getItem("notas");
    
    if (notasGuardadas) {
        notas = JSON.parse(notasGuardadas);
        console.log(`Se cargaron ${notas.length} notas desde Local Storage`);
        
        notas.forEach(textoNota => {
            crearElementoNota(textoNota);
        });
    }
}

function guardarNotas() {
    localStorage.setItem("notas", JSON.stringify(notas));
    console.log("Notas guardadas:", notas);
}

function crearElementoNota(textoNota) {
    const li = document.createElement("li");
    li.textContent = textoNota;
    
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    
    btnEliminar.addEventListener("click", function() {
        listaNotas.removeChild(li);
        
        const index = notas.indexOf(textoNota);
        notas.splice(index, 1);
        
        guardarNotas();
        console.log("Nota eliminada:", textoNota);
    });
    
    li.appendChild(btnEliminar);
    listaNotas.appendChild(li);
}

btnAgregar.addEventListener("click", function() {
    const textoNota = inputNota.value;
    
    if (textoNota === "") {
        alert("Por favor escribe una nota");
        return;
    }
    
    notas.push(textoNota);
    crearElementoNota(textoNota);
    guardarNotas();
    
    console.log("Nota agregada:", textoNota);
    
    inputNota.value = "";
    inputNota.focus();
});

cargarNotas();