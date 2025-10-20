const estudiantes = [
    {
        cedula: "0951234567",
        apellidos: "García Pérez",
        nombres: "María José",
        programaAcademico: "Ingeniería en Sistemas",
        materias: ["Algoritmo", "Cálculo", "Inglés"],
        promedioNota: 8.75
    },
    {
        cedula: "0987654321",
        apellidos: "Martínez López",
        nombres: "Carlos Andrés",
        programaAcademico: "Medicina",
        materias: ["Química", "Biología", "Inglés"],
        promedioNota: 9.10
    },
    {
        cedula: "0912345678",
        apellidos: "Rodríguez Sánchez",
        nombres: "Ana Lucía",
        programaAcademico: "Derecho",
        materias: ["Humanidades", "Procesal", "Inglés"],
        promedioNota: 8.95
    },
    {
        cedula: "0976543210",
        apellidos: "Torres Zambrano",
        nombres: "Diego Alejandro",
        programaAcademico: "Arquitectura",
        materias: ["Diseño", "Cálculo", "Inglés"],
        promedioNota: 8.50
    },
    {
        cedula: "0998765432",
        apellidos: "Vera Castillo",
        nombres: "Sofía Valentina",
        programaAcademico: "Psicología",
        materias: ["Psicología", "Sociales", "Humanidades"],
        promedioNota: 9.25
    }
];

// Programa
const prompt = require('prompt-sync')({sigint: true});

function GestionEstudiantes() {

    let continuar = true;

    do {
        console.log("----Menú del programa----");
        console.log("Ingrese una opcion:");
        console.log("1: Agregar Estudiante");
        console.log("2: Listar Estudiantes (por apellido)");
        console.log("3: Buscar Estudiante (por cedula)");
        console.log("4: Actualizar datos Estudiante");
        console.log("5: Eliminar Estudiante");
        console.log("6: Salir del programa");

        let opcion = prompt("Ingrese la opción: ");

        switch (opcion) {
            case "1":
                agregar();
                break;
            case "2":
                Listar();
                break;
            case "3":
                buscar();
                break;
            case "4":
                actualizar();
                break;
            case "5":
                eliminar();
                break;
            case "6":
                console.log("saliendo del programa...");
                continuar = false;
                break;
            default:
                console.log("Opcion incorrecta, intente nuevamente!")
                break;
        }
    } while (continuar);
}

// Función Agregar estudiante
function agregar() {

    const cedula = prompt("Ingrese la  cedula: ");
    if (estudiantes.find(e => e.cedula === cedula)) {
        console.log("ya existe un estudiante con esta cedula!");
        return;
    }

    const apellidos = prompt("Ingrese los apellidos: ");
    const nombres = prompt("Ingrese los nombres: ");
    const programaAcademico = prompt("Ingrese el programa académico: ");
    const materias = prompt("Ingrese las materias (separadas por coma (,) ): ").split(",");
    const promedioNota = parseFloat(prompt("Ingrese el promedio de notas: "));

    const nuevo = { cedula, apellidos, nombres, programaAcademico, materias, promedioNota };
    estudiantes.push(nuevo);
    console.log(`Estudiante ${cedula} agregado con éxito.`);
}

//Función para mostrar a los estudiantes
function Listar() {

    if (estudiantes.length === 0) {
        console.log("no hay estudiantes registrados!");
        return;
    }

    const ordenados = [...estudiantes].sort((a, b) => a.apellidos.localeCompare(b.apellidos));
    console.log("\n Estudiantes ordenados por apellido:");
    ordenados.forEach(e => {
        console.log(`${e.apellidos}, ${e.nombres} - Cedula: ${e.cedula} - Programa: ${e.programaAcademico}`);
    });
}

// Función para buscar estudiante
function buscar() {
    const cedula = prompt("Ingrese la cedula del estudiante a buscar: ");
    const estudiante = estudiantes.find(e => e.cedula === cedula);

    if (estudiante) {
        console.log("Estudiante encontrado!:");
        console.log(estudiante);
    } else {
        console.log("no se encontró ningún estudiante con esa cedula.");
    }
}

// Función para actualizar estudiantes
function actualizar() {

    const cedula = prompt("Ingrese la cedula del estudiante a actualizar: ");
    const estudiante = estudiantes.find(e => e.cedula === cedula);

    if (!estudiante) {
        console.log("no existe un estudiante con esa cedula!");
        return;
    }

    console.log("Ingrese los nuevos datos (Enter para dejar el valor actual):");
    const nuevosApellidos = prompt(`Apellidos [${estudiante.apellidos}]: `) || estudiante.apellidos;
    const nuevosNombres = prompt(`Nombres [${estudiante.nombres}]: `) || estudiante.nombres;
    const nuevoPrograma = prompt(`Programa académico [${estudiante.programaAcademico}]: `) || estudiante.programaAcademico;
    const nuevasMaterias = prompt(`Materias (separadas por coma) [${estudiante.materias.join(",")}]: `);
    const nuevoPromedio = prompt(`Promedio notas [${estudiante.promedioNota}]: `);

    estudiante.apellidos = nuevosApellidos;
    estudiante.nombres = nuevosNombres;
    estudiante.programaAcademico = nuevoPrograma;
    if (nuevasMaterias.trim() !== "") estudiante.materias = nuevasMaterias.split(",");
    if (nuevoPromedio.trim() !== "") estudiante.promedioNota = parseFloat(nuevoPromedio);

    console.log(`Se actualizaron los datos del estudiante ${cedula}`);
}

// Funcion para eliminar estudiantes
function eliminar() {

    const cedula = prompt("Ingrese la cedula del estudiante a eliminar: ");
    const indice = estudiantes.findIndex(e => e.cedula === cedula);

    if (indice === -1) {
        console.log(`No se encontró ningún estudiante con cedula ${cedula}`);
        return;
    }

    estudiantes.splice(indice, 1);
    console.log(`Estudiante ${cedula} eliminado!`);
}

// ejecución
GestionEstudiantes();