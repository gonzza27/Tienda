const comics = [
    {
        id: 1,
        titulo: "Spider-Man: Blue",
        editorial: "Marvel",
        precio: 1200,
        descripcion: "Una mirada melancólica al pasado de Peter Parker y su primer amor, Gwen Stacy.",
        imagen: "https://m.media-amazon.com/images/I/71xrhA6rSVL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id: 2,
        titulo: "Batman: Año Uno",
        editorial: "DC Comics",
        precio: 1100,
        descripcion: "El legendario origen del Caballero de la Noche escrito por Frank Miller.",
        imagen: "https://http2.mlstatic.com/D_NQ_NP_913582-MLU75013958244_032024-O.webp"
    },
    {
        id: 3,
        titulo: "Watchmen Compendio",
        editorial: "DC Comics",
        precio: 2500,
        descripcion: "La obra maestra de Alan Moore que cambió la historia del cómic para siempre.",
        imagen: "https://http2.mlstatic.com/D_NQ_NP_829713-MLA80794989858_112024-O.webp"
    },
    {
        id: 4,
        titulo: "Chainsaw Man Vol. 1",
        editorial: "Manga",
        precio: 650,
        descripcion: "Denji es un chico pobre que hace un pacto con un demonio motosierra. ¡Acción pura!",
        imagen: "https://http2.mlstatic.com/D_NQ_NP_834040-MLU52317390591_112022-O.webp"
    }
];

let carrito = [];

function cargarCatalogo() {
    const grilla = document.getElementById("grilla-comics");
    grilla.innerHTML = "";

    comics.forEach(comic => {
        grilla.innerHTML += `
            <div class="tarjeta-comic">
                <img src="${comic.imagen}" alt="${comic.titulo}">
                <div>
                    <span class="editorial">${comic.editorial}</span>
                    <h3>${comic.titulo}</h3>
                    <p class="descripcion">${comic.descripcion}</p>
                </div>
                <div>
                    <p class="precio">$${comic.precio}</p>
                    <button onclick="agregarAlCarrito(${comic.id})">Agregar al Carrito</button>
                </div>
            </div>
        `;
    });
}

function agregarAlCarrito(id) {
    const productoSeleccionado = comics.find(c => c.id === id);
    carrito.push(productoSeleccionado);
    actualizarInterfazCarrito();
}

function actualizarInterfazCarrito() {
    const contenedorItems = document.getElementById("items-carrito");
    contenedorItems.innerHTML = "";

    if (carrito.length === 0) {
        contenedorItems.innerHTML = '<p class="carrito-vacio">El carrito está vacío.</p>';
        document.getElementById("subtotal").innerText = "$0.00";
        document.getElementById("descuento").innerText = "-$0.00";
        document.getElementById("total-final").innerText = "$0.00";
        return;
    }

    carrito.forEach((item, index) => {
        contenedorItems.innerHTML += `
            <div class="item-en-carrito">
                <div>
                    <strong>${item.titulo}</strong>
                    <br><small>$${item.precio}</small>
                </div>
                <button style="background:#555; padding:4px 8px;" onclick="eliminarDelCarrito(${index})">❌</button>
            </div>
        `;
    });

    
    let subtotal = 0;
    carrito.forEach(item => subtotal += item.getPrecio ? item.getPrecio() : item.precio); 

    let porcentajeDescuento = 0;
    if (subtotal > 3000) {
        porcentajeDescuento = 0.15; 
    } else if (carrito.length >= 4) {
        porcentajeDescuento = 0.10; 
    }

    let descuentoVal = subtotal * porcentajeDescuento;
    let totalFinalVal = subtotal - descuentoVal;

    document.getElementById("subtotal").innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById("descuento").innerText = `-$${descuentoVal.toFixed(2)}`;
    document.getElementById("total-final").innerText = `$${totalFinalVal.toFixed(2)}`;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarInterfazCarrito();
}

function finalizarCompra() {
    if(carrito.length === 0) return;
    alert("¡Compra procesada con éxito! Gracias por tu visita.");
    carrito = [];
    actualizarInterfazCarrito();
}

cargarCatalogo();