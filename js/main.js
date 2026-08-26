const bienvenido = "Bienvenido";

alert(bienvenido);

let continuar = "si";

while (continuar.toLowerCase() === "si") {

    let nombreProducto = prompt("Ingrese el nombre del producto:");

    let stockActual = Number(
        prompt("Ingrese la cantidad actual de stock:")
    );

    let unidadesIngresadas = Number(
        prompt("Ingrese la cantidad de unidades que ingresaron:")
    );

    let stockActualizado = stockActual + unidadesIngresadas;

    console.log(bienvenido);
    console.log("Producto: " + nombreProducto);
    console.log("Stock anterior: " + stockActual);
    console.log("Unidades ingresadas: " + unidadesIngresadas);
    console.log("Stock actualizado: " + stockActualizado);

    if (stockActualizado < 5) {
        alert(
            "Producto: " + nombreProducto +
            "\nStock actualizado: " + stockActualizado +
            "\n!! Stock crítico. Es necesario reponer."
        );
    } else {
        alert(
            "Producto: " + nombreProducto +
            "\nStock actualizado: " + stockActualizado +
            "\nPositivo Stock suficiente."
        );
    }

    continuar = prompt("¿Desea cargar otro producto? Escriba SI o NO:");
}

alert("Control de stock finalizado.");