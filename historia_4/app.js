const inputNombre = document.getElementById("nombre");
const inputPrecio = document.getElementById("precio");
const btnAgregar = document.getElementById("btnAgregar");
const btnSincronizar = document.getElementById("btnSincronizar");
const listaProductos = document.getElementById("listaProductos");
const mensajes = document.getElementById("mensajes");

let productos = [];

function mostrarMensaje(texto) {
    mensajes.innerHTML = texto;
    console.log(texto);
}

function guardarEnLocalStorage() {
    localStorage.setItem("productos", JSON.stringify(productos));
    console.log("Guardado en Local Storage");
}

function cargarDesdeLocalStorage() {
    const guardado = localStorage.getItem("productos");
    
    if (guardado) {
        productos = JSON.parse(guardado);
        console.log("Cargados " + productos.length + " productos");
        mostrarProductos();
    }
}

function mostrarProductos() {
    listaProductos.innerHTML = "";
    
    for (let i = 0; i < productos.length; i++) {
        const li = document.createElement("li");
        li.textContent = productos[i].nombre + " - $" + productos[i].precio + " ";
        
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.onclick = function() {
            productos.splice(i, 1);
            mostrarProductos();
            guardarEnLocalStorage();
            console.log("Producto eliminado");
        };
        
        li.appendChild(btnEliminar);
        listaProductos.appendChild(li);
    }
}

function agregarProducto() {
    const nombre = inputNombre.value;
    const precio = inputPrecio.value;
    
    if (nombre == "" || precio == "") {
        mostrarMensaje("Llena todos los campos");
        return;
    }
    
    const producto = {
        nombre: nombre,
        precio: precio
    };
    
    productos.push(producto);
    mostrarProductos();
    guardarEnLocalStorage();
    
    inputNombre.value = "";
    inputPrecio.value = "";
    
    console.log("Producto agregado");
}

async function guardarEnNube() {
    console.log("Guardando en la nube...");
    
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(productos)
        });
        
        const resultado = await respuesta.json();
        console.log("Respuesta:", resultado);
        mostrarMensaje("Guardado en la nube");
        
    } catch (error) {
        console.log("Error:", error);
        mostrarMensaje("Error al guardar");
    }
}

btnAgregar.onclick = agregarProducto;
btnSincronizar.onclick = guardarEnNube;

cargarDesdeLocalStorage();