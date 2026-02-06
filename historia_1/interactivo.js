const nombre_usuario = prompt("Por favor, ingresa tu nombre:");

const edad_ingresada = prompt("Por favor, ingresa tu edad:");

const edad_numero = Number(edadIngresada);

if (isNaN(edad_numero)) {
    console.error("Error: Por favor, ingresa una edad válida en números.");
    
} else {
    if (edad_numero < 18) {
        console.log("hola " + nombre_usuario + ", eres menor de edad.");
        alert("hola " + nombre_usuario + ", eres menor de edad.");
        
    } else {
        console.log("hola " + nombre_usuario + ", eres mayor de edad.");
        alert("hola " + nombre_usuario + ", eres mayor de edad.");
    }
}