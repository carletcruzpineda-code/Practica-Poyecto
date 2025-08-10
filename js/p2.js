document.addEventListener("DOMContentLoaded", function () {
    let agregarProductos = JSON.parse(localStorage.getItem("agregarProductos")) || [];
    mostrarProductos();

    function mostrarProductos() {
        const contenedor = document.getElementById("contenedorProductos");
        if (!contenedor) return; // Seguridad adicional

        for (let index = 0; index < agregarProductos.length; index++) {
            const producto = agregarProductos[index];

            const divlistadoProducto = document.createElement("div");
            divlistadoProducto.classList.add("listadoProductos");

            const info = document.createElement("div");
            info.classList.add("infoProductos");

            const nombre = document.createElement("p");
            nombre.textContent = `Nombre: ${producto.producto}`;

            const precio = document.createElement("p");
            precio.textContent = `Precio: ${producto.costo}`;

            const cantidad = document.createElement("p");
            cantidad.textContent = `Cantidad: ${producto.inventario}`;

            const categoria = document.createElement("p");
            categoria.textContent = `Categoría: ${producto.categ}`;

            info.appendChild(nombre);
            info.appendChild(precio);
            info.appendChild(cantidad);
            info.appendChild(categoria);

            divlistadoProducto.appendChild(info);
            contenedor.appendChild(divlistadoProducto);
        }
    }
});