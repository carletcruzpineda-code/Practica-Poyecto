const nombreproducto = document.getElementById("nombre");
const entradaprecio = document.getElementById("precio");
const entradacategoria = document.getElementById("categoria");
const cantidisponible = document.getElementById("cantidad");
const btnGuardar = document.getElementById("guardarBtn");

// Cargar productos existentes o inicializar arreglo vacío
let agregarProductos = JSON.parse(localStorage.getItem("agregarProductos")) || [];

btnGuardar.addEventListener("click", function () {
    const nombre = nombreproducto.value.trim();
    const precio = entradaprecio.value.trim();
    const categoria = entradacategoria.value.trim();
    const cantidad = cantidisponible.value.trim();

    if (nombre === "" || precio === "" || categoria === "" || cantidad === "") {
        alert("Completa los espacios en blanco");
        return;
    }

    const infop = {
        producto: nombre,
        costo: precio,
        categ: categoria,
        inventario: cantidad
    };

    agregarProductos.push(infop);
    localStorage.setItem("agregarProductos", JSON.stringify(agregarProductos));

    // Opcional: Limpiar campos después de guardar
    nombreproducto.value = "";
    entradaprecio.value = "";
    entradacategoria.value = "";
    cantidisponible.value = "";

    alert("Producto guardado correctamente");
});