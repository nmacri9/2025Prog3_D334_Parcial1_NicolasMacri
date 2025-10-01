// EJERCICIO 1
const frutasTienda = [
  { id: 1, nombre: "anana", precio: 3000, ruta_img: "./img/anana.jpg" },
  { id: 2, nombre: "arandano", precio: 5000, ruta_img: "./img/arandano.jpg" },
  { id: 3, nombre: "banana", precio: 1000, ruta_img: "./img/banana.jpg" },
  { id: 4, nombre: "frambuesa", precio: 4000, ruta_img: "./img/frambuesa.png" },
  { id: 5, nombre: "frutilla", precio: 3000, ruta_img: "./img/frutilla.jpg" },
  { id: 6, nombre: "kiwi", precio: 2000, ruta_img: "./img/kiwi.jpg" },
  { id: 7, nombre: "mandarina", precio: 800, ruta_img: "./img/mandarina.jpg" },
  { id: 8, nombre: "manzana", precio: 1500, ruta_img: "./img/manzana.jpg" },
  { id: 9, nombre: "naranja", precio: 9000, ruta_img: "./img/naranja.jpg" },
  { id: 10, nombre: "pera", precio: 2500, ruta_img: "./img/pera.jpg" },
  { id: 11, nombre: "pomelo-amarillo", precio: 2000, ruta_img: "./img/pomelo-amarillo.jpg" },
  { id: 12, nombre: "pomelo-rojo", precio: 2000, ruta_img: "./img/pomelo-rojo.jpg" },
  { id: 13, nombre: "sandia", precio: 6000, ruta_img: "./img/sandia.jpg" }
];

// Variables del DOM
// carrito vacio y el contenedor del carrito en html

let carrito = [];
let listaParaOrdenar = frutasTienda.slice() // otra lista igual para ordenar todas las frutas sin modificar frutasTienda
const contenedorCarrito = document.getElementById("contenedor-carrito")


//EJ 2
const alumno = {
  nombre: "Nicolás",
  apellido: "Macri"
};
// muestra en el nav los datos del alumno (yo)
function imprimirDatosAlumno() {
  // mensaje en la consola 
  console.log(`Alumno: ${alumno.nombre} ${alumno.apellido}`);

  const nav = document.getElementById("nav-alumno");
  nav.innerHTML = `<p>${alumno.nombre} ${alumno.apellido}</p>`;

}
// la funcion que imprime alumno, recupera el carrito guardado y muestra productos + carrito

function init() {
  imprimirDatosAlumno();    

  const carritoGuardado = localStorage.getItem("carrito");
  if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado) //se recupera el carrito
  }


  mostrarLista(frutasTienda);
  mostrarCarrito();
}


//EJ 3
// recorre la lista de frutas y arma el HTML para mostrarlas en pantalla

function mostrarLista(frutasTienda) {
  let htmlProductos = "";

  frutasTienda.forEach(fruta => {
    htmlProductos += `
      <div class="card-producto">
        <img src="${fruta.ruta_img}" alt="${fruta.nombre}">
        <h3>${fruta.nombre}</h3>
        <p>$${fruta.precio}</p>
        <button class="boton-agregar" onclick="agregarACarrito(${fruta.id})">Agregar al carrito</button>
      </div>
    `;
  });

  document.getElementById("contenedor-productos").innerHTML = htmlProductos;
}

//EJ 4
// la barra de busqueda desde html
const barraBusqueda = document.getElementById("barra-busqueda")

// funcionalidad para filtrar las frutas 
function filtrarProducto() {
  let valorBusqueda = barraBusqueda.value.toLowerCase();

  let productosFiltrados = frutasTienda.filter(function(fruta) {
    return fruta.nombre.toLowerCase().includes(valorBusqueda);
  });

  mostrarLista(productosFiltrados);
}

// evento para cada vez que escribo en la barra
barraBusqueda.addEventListener("input", filtrarProducto);


// ej 5 .1
function agregarACarrito(idFruta) {
  // Busco la fruta por id
  let frutaSeleccionada = frutasTienda.find(fruta => fruta.id === idFruta);

  carrito.push(frutaSeleccionada);

  // se guarda el carrito en el local
  localStorage.setItem("carrito", JSON.stringify(carrito));

  mostrarCarrito();
}

//Ej 5 .2
function mostrarCarrito() {
  let htmlCarrito = "<ul>";
  let total = 0;

 // recorro el carrito y voy sumando productos + botones
  carrito.forEach(function(fruta, index) {
  htmlCarrito += `
    <li>
      ${fruta.nombre} - $${fruta.precio}
      <button class="boton-eliminar" onclick="eliminarDelCarrito(${index})">Eliminar</button>
    </li>
  `;
  total += fruta.precio; // suma los precios!
});


if (carrito.length > 0) {
// si hay productos, muestro el botón de vaciar y el total
  htmlCarrito += "</ul>"; 
  htmlCarrito += `
    <div class="carrito-footer">
      <button id="vaciar-carrito" class="boton-eliminar" onclick="vaciarCarrito()">Vaciar carrito</button>
      <p>Total: $${total}</p>
    </div>
  `;
} else {
  htmlCarrito = "<p>Carrito vacío</p>";
}


  contenedorCarrito.innerHTML = htmlCarrito;
  // actualiza el contador en el header
  contadorCarrito.innerText = `Carrito: ${carrito.length} producto${carrito.length !== 1 ? "s" : ""}`;
}

// Ej 5 .3 (funcion que elimina un solo producto)

function eliminarDelCarrito(indice) {
  carrito.splice(indice, 1)

  localStorage.setItem("carrito", JSON.stringify(carrito));

  mostrarCarrito();
}
// EJ 9 (funcionalidad para vaciar el carrito)
function vaciarCarrito() {
  carrito = []; 
  localStorage.setItem("carrito", JSON.stringify(carrito));

  mostrarCarrito();
}

// EJ 6 (Local storage ^ arriba)


// Ej 7 (contador carrito etc )

const contadorCarrito = document.getElementById("contador-carrito");

// EJ 8 (botones)

// botón ordenar por nombre
document.getElementById("ordenar-nombre").addEventListener("click", function() {
  listaParaOrdenar.sort((a, b) => a.nombre.localeCompare(b.nombre));
  mostrarLista(listaParaOrdenar);
});

// botón ordenar por precio de menor amayor
document.getElementById("ordenar-precio").addEventListener("click", function() {
  listaParaOrdenar.sort((a, b) => a.precio - b.precio);
  mostrarLista(listaParaOrdenar);
});









init();