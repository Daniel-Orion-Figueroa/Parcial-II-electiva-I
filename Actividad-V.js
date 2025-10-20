const readline = require("readline-sync");

const productos = [
    {
        idProducto: "0123",
        nombreProducto: "productoPrueba",
        precioProducto: "65000",
        stockProducto: "8",
        estadoProducto: "Disponible"
    }
]

// Programa
function gestionproductos() {
    
    let continuar = true;

    do {
        console.log("----Menú del programa----");
        console.log("Ingrese una opcion:");
        console.log("1: Agregar Producto");
        console.log("2: Actualizar Stock de un producto");
        console.log("3: Listar Producto (alfabeticamente por el nombre)");
        console.log("4: Salir del programa");

        const opcion = readline.question("Ingrese una opcion: ");
        switch(opcion) {
            case "1":
                agregarProducto();
                break;
            case "2":
                actualizarStockProducto();
                break;
            case "3":
                listarproductos();
                break;
            case "4":
                console.log("Saliendo del programa...");
                continuar = false;
                break;
            default:
                console.log("Opción incorrecta: ingrese una opción valida!");
                break;
        }
    } while (continuar);
}

// función para agregar productos
function agregarProducto() {

    const idProducto = readline.question("Ingrese el id del producto: ");

    if (productos.find(e => e.idProducto === idProducto)) {
        console.log("Ya existe este ID en otro producto");
        return;
    }

    const nombreProducto = readline.question("Ingrese el nombre del producto: ");
    const precioProducto = readline.question("Ingrese el precio del producto: ");
    const stockProducto = readline.question("Ingrese el stock del producto: ");

    let estadoProducto = "Disponible";
    if (stockProducto < 1 || stockProducto < 0) {
        estadoProducto = "Agotado";
        console.log("Debe ingresar valores mayores o iguales a 0");
    }

    const nuevo = { idProducto, nombreProducto, precioProducto, stockProducto, estadoProducto };

    productos.push(nuevo);

    console.log(`Producto ${idProducto} agregado con exito!`);
}

// Función para actualizar el stock de un producto por ID
function actualizarStockProducto() {

    const idProducto = readline.question("Ingrese el ID del producto: ");
    const producto = productos.find(e => e.idProducto === idProducto);

    if (!producto) {
        console.log("El producto no existe!");
        return;
    }

    console.log();

    const nuevoStock = readline.question(`Ingrese el nuevo stock del producto [${idProducto}] o precione enter para dejarlo igual: `) || producto.stockProducto;

    producto.stockProducto = nuevoStock;

    if (producto.stockProducto > 0) {
        producto.estadoProducto = "Disponible";
    } else {
        producto.estadoProducto = "Agotado";
    }

    console.log(`Se actualizó el stock del producto [${idProducto}]`);
}

// Función para listar los productos en orden alfabetico
function listarproductos() {

    if (productos.length === 0) {
        console.log("No hay productos almacenados!");
        return;
    }
    
    const ordenados = [...productos].sort((a, b) => a.nombreProducto.localeCompare(b.nombreProducto));
    console.log("\n Productos ordenados alfabeticamente:");

    ordenados.forEach(e => {
        console.log(`${e.nombreProducto} - Codigo: ${e.idProducto} - Precio: ${e.precioProducto} - Stock: ${e.stockProducto} - Estado: ${e.estadoProducto}`);
    })
}

// ejecución del programa
gestionproductos();
