let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

let contenedor = document.getElementById("productos-carrito");

function mostrarCarrito(){

    contenedor.innerHTML = "";

    if(carrito.length === 0){

        contenedor.innerHTML =
        "<h2 class='carrito-vacio'>Tu carrito está vacío</h2>";

        return;
    }

    // Carrito funciones especiales hechas por william
carrito.forEach((producto, indice) => {

    contenedor.innerHTML += `
    <div class="producto">
        <div class="producto-imagen">
            <img src="${producto.imagen}">
        </div>
        <div class="producto-info">
            <h2>${producto.nombre}</h2>
            <p>${producto.precio}</p>
            <button onclick="eliminarProducto(${indice})">
                Eliminar
            </button>
        </div>
    </div>
    `;
});
}

function eliminarProducto(indice){

    carrito.splice(indice, 1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
}

function vaciarCarrito(){

    localStorage.removeItem("carrito");

    carrito = [];

    mostrarCarrito();
}
//esto calcula lo del carrito :>
mostrarCarrito();

function mostrarCarrito(){
    contenedor.innerHTML = "";

    if(carrito.length === 0){
        contenedor.innerHTML = `
        <div class="carrito-vacio">
            <i class="fas fa-shopping-cart"></i>
            Tu carrito está vacío
        </div>`;
        actualizarResumen(0);
        return;
    }

    carrito.forEach((producto, indice) => {
        contenedor.innerHTML += `
        <div class="producto">
            <div class="producto-imagen">
                <img src="${producto.imagen}">
            </div>
            <div class="producto-info">
                <h2>${producto.nombre}</h2>
                <p>${producto.precio}</p>
                <button onclick="eliminarProducto(${indice})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </div>
        </div>`;
    });

    const subtotal = carrito.reduce((acc, p) => {
        return acc + parseFloat(p.precio.replace('$', ''));
    }, 0);

    actualizarResumen(subtotal);
}

function actualizarResumen(subtotal){
    const iva = subtotal * 0.13;
    const total = subtotal + iva;

    document.getElementById("subtotal").innerText = "$" + subtotal.toFixed(2);
    document.getElementById("iva").innerText = "$" + iva.toFixed(2);
    document.getElementById("total").innerText = "$" + total.toFixed(2);
}

//noti de gracias por comprar
function mostrarNotificacion(mensaje){
    const notif = document.createElement("div");
    notif.innerText = mensaje;
    notif.style.cssText = `
        position: fixed;
        bottom: -100px;
        right: 30px;
        background: #bf5af2;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-family: Normal;
        font-size: 13px;
        z-index: 9999;
        box-shadow: 0 4px 20px rgba(191,90,242,0.4);
        transition: bottom 0.4s ease, opacity 0.5s ease;
    `;
    document.body.appendChild(notif);

    setTimeout(() => { notif.style.bottom = "30px"; }, 10);
    setTimeout(() => {
        notif.style.opacity = "0";
        notif.style.bottom = "-100px";
        setTimeout(() => notif.remove(), 500);
    }, 2500);
}

function finalizarCompra(){
    mostrarNotificacion("🎉 ¡Gracias por tu compra!");
    
    setTimeout(() => {
        localStorage.removeItem("carrito");
        carrito = [];
        mostrarCarrito();
    }, 1000);
}
