
const nombreProducto = prompt("Ingrese el nombre del producto:");

const stockActual = Number(
    prompt("Ingrese la cantidad actual de stock:")
);

const unidadesIngresadas = Number(
    prompt("Ingrese la cantidad de unidades que ingresaron:")
);


const stockActualizado = stockActual + unidadesIngresadas;


console.log("Producto: " + nombreProducto);
console.log("Stock anterior: " + stockActual);
console.log("Unidades ingresadas: " + unidadesIngresadas);
console.log("Stock actualizado: " + stockActualizado);


alert(
    "Producto: " + nombreProducto +
    "\nStock anterior: " + stockActual +
    "\nUnidades ingresadas: " + unidadesIngresadas +
    "\nStock actualizado: " + stockActualizado
);