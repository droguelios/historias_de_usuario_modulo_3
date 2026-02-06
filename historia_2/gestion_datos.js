const productos = {
    producto1: {
        id: 1,
        nombre: "Laptop",
        precio: 1200
    },
    producto2: {
        id: 2,
        nombre: "Mouse",
        precio: 25
    },
    producto3: {
        id: 3,
        nombre: "Teclado",
        precio: 45
    },
    producto4: {
        id: 4,
        nombre: "Monitor",
        precio: 300
    }
};

const numerosConDuplicados = new Set([1, 2, 3, 4, 5, 2, 3, 6, 7, 1, 8, 9, 5]);

console.log("Set con duplicados eliminados:");
console.log(numerosConDuplicados);

numerosConDuplicados.add(10);
console.log("Después de agregar 10:");
console.log(numerosConDuplicados);

console.log("¿Existe el número 5?", numerosConDuplicados.has(5));
console.log("¿Existe el número 15?", numerosConDuplicados.has(15));

numerosConDuplicados.delete(3);
console.log("Después de eliminar 3:");
console.log(numerosConDuplicados);

console.log("Recorriendo el Set:");
for (const numero of numerosConDuplicados) {
    console.log(numero);
}

const categoriaProductos = new Map();
categoriaProductos.set("Computación", "Laptop");
categoriaProductos.set("Accesorios", "Mouse");
categoriaProductos.set("Periféricos", "Teclado");
categoriaProductos.set("Pantallas", "Monitor");

console.log("Recorriendo el objeto productos con for...in:");
for (const clave in productos) {
    console.log(`${clave}:`, productos[clave]);
}

console.log("recorriendo el Set con for of:");
for (const valor of numerosConDuplicados) {
    console.log(`Valor: ${valor}`);
}

console.log("recorriendo el Map con forEach:");
categoriaProductos.forEach((valor, clave) => {
    console.log(`Categoría: ${clave} - Producto: ${valor}`);
});

console.log("usando Object.keys():");
console.log(Object.keys(productos));

console.log("usando Object.values():");
console.log(Object.values(productos));

console.log("usando Object.entries():");
console.log(Object.entries(productos));

function validarProducto(producto) {
    if (!producto.id || typeof producto.id !== "number") {
        return false;
    }
    if (!producto.nombre || typeof producto.nombre !== "string") {
        return false;
    }
    if (!producto.precio || typeof producto.precio !== "number") {
        return false;
    }
    return true;
}

console.log("\nValidación de productos:");
for (const clave in productos) {
    const esValido = validarProducto(productos[clave]);
    console.log(`${productos[clave].nombre} - Válido: ${esValido}`);
}

console.log("Lista completa de productos:");
console.log(productos);

console.log("set de números unicos:");
console.log(numerosConDuplicados);

console.log("map de categorías y productos:");
console.log(categoriaProductos);