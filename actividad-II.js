const libros = [];

function AgregarLibro(title, author, year, isbn) {

    if (!title || !author || isNaN(Number(year)) || !isbn) return false;

    libros.push({title, author, year: Number(year), isbn});
    return true;
}

function ListarLibros() {

    return libros.map((l,i)=>({posicion:i+1,title:l.title,author:l.author,year:l.year,isbn:l.isbn}));
}

function BuscarPortitleOAuthor(args) {

    if (!args) return [];

    const q = String(args).toLowerCase();
    return libros.filter(l=> l.title.toLowerCase().includes(q) || l.author.toLowerCase().includes(q));
}

// usando las funciones
agregarLibro("Bajo la misma estrella","John Green",2012,"9785170867127");
agregarLibro("El sútil arte de que te importe un carajo","Mark Manson",2018,"9781404117150");

console.log(listarLibros());
console.log(buscarLibrosPortitleOAuthor("mark"));
