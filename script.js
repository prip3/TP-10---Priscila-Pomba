// Registrar producto
function registrarProducto(){

    let nombre = document.getElementById("nombre").value;
    let precio = parseFloat(document.getElementById("precio").value);


    if(nombre == ""){
        alert("Debe ingresar el nombre del producto.");
        return;
    }


    if(isNaN(precio)){
        alert("Debe ingresar un precio válido.");
        return;
    }


    // Obtener productos guardados
    let productos = JSON.parse(localStorage.getItem("productos")) || [];


    // Crear nuevo producto
    let producto = {
        nombre: nombre,
        precio: precio
    };


    // Agregarlo al array
    productos.push(producto);


    // Guardar nuevamente el array completo
    localStorage.setItem("productos", JSON.stringify(productos));


    alert("Producto registrado correctamente");


    // Limpiar inputs
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";


    // Mostrar resultado
    document.getElementById("resultado").style.display = "block";

    document.getElementById("resultado").innerHTML =
    `
    <h2>Producto registrado:</h2>
    <h3>Producto: ${nombre}</h3>
    <h3>Precio: $${precio}</h3>
    `;
}



// Mostrar todos los productos en informacion.html
function mostrarProductos(){

    let productos = JSON.parse(localStorage.getItem("productos")) || [];


    let contenedor = document.getElementById("datosProducto");


    if(productos.length == 0){

        contenedor.innerHTML = "<h3>No hay productos registrados.</h3>";

        return;
    }


    contenedor.innerHTML = "";


    productos.forEach((producto, index) => {

        contenedor.innerHTML +=
        `
        <div>
            <h3>Producto ${index + 1}</h3>
            <p>Nombre: ${producto.nombre}</p>
            <p>Precio: $${producto.precio}</p>
            <hr>
        </div>
        `;

    });

}



// Limpiar todos los productos
function limpiar(){

    localStorage.removeItem("productos");

    document.getElementById("resultado").innerHTML = "";
}



// Cambiar páginas
function cambiarPagina(pagina){

    if(pagina == 1){
        window.location.href = "index.html";
    }


    if(pagina == 2){
        window.location.href = "informacion.html";
    }

}



// Ejecutar cuando estamos en información.html
if(window.location.pathname.includes("informacion.html")){

    mostrarProductos();

}