console.log("GamerStore funcionando");

let cantidadModal = 1;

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

function agregarCarrito(nombre, precio, imagen){
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    for(let i = 0; i < cantidadModal; i++){
        carrito.push({
            nombre: nombre,
            precio: precio,
            imagen: imagen
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    document.getElementById("contador").innerText = carrito.length;

    mostrarNotificacion(" " + cantidadModal + "x " + nombre + " agregado al carrito");
}

function buscarProducto(){
    let texto = document.getElementById("busqueda").value.toLowerCase().trim();
    let productos = document.querySelectorAll(".producto");

    productos.forEach(producto => {
        let nombre = producto.querySelector("h2").innerText.toLowerCase();
        let categoria = producto.dataset.categoria.toLowerCase();

        if(nombre.includes(texto) || categoria.includes(texto)){
            producto.style.display = "block";
        } else {
            producto.style.display = "none";
        }
    });
}

function abrirModal(nombre, precio, descripcion, imagen){
    cantidadModal = 1;
    document.getElementById("modal-cantidad").innerText = 1;
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modal-titulo").innerText = nombre;
    document.getElementById("modal-precio").innerText = precio;
    document.getElementById("modal-descripcion").innerText = descripcion;
    document.getElementById("modal-img").src = imagen;

    document.getElementById("boton-carrito-modal").onclick = function(){
        agregarCarrito(nombre, precio, imagen);
    };

document.querySelector(".btn-comprar-ahora").onclick = function(){
    mostrarNotificacion("🛒 ¡Gracias por tu compra!");
};
}

function cerrarModal(){
    document.getElementById("modal").style.display = "none";
}

function cambiarCantidad(valor){
    cantidadModal = Math.max(1, cantidadModal + valor);
    document.getElementById("modal-cantidad").innerText = cantidadModal;
}

window.onclick = function(event){
    let modal = document.getElementById("modal");
    if(event.target == modal){
        cerrarModal();
    }
}

window.onload = function(){
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    document.getElementById("contador").innerText = carrito.length;
};

const links = document.querySelectorAll('.barra-categorias a');
const productos = document.querySelectorAll('.producto');

links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        links.forEach(l => l.classList.remove('activo'));
        this.classList.add('activo');

        const filtro = this.dataset.filtro;

        productos.forEach(producto => {
            if (filtro === 'todos' || producto.dataset.categoria === filtro) {
                producto.style.display = 'block';
            } else {
                producto.style.display = 'none';
            }
        });
    });
});

function abrirLogin(){
    document.getElementById("modal-login").style.display = "flex";
}

function cerrarLogin(){
    document.getElementById("modal-login").style.display = "none";
}

const imagenes = [
    "img/setupgamer.jpg",
    "img/setupgamer2.jpg",
    "img/setupgamer3.jpg"
];

let indiceSlide = 0;

setInterval(() => {
    indiceSlide = (indiceSlide + 1) % imagenes.length;
    const slide = document.getElementById("hero-slide");
    slide.style.opacity = "0";
    setTimeout(() => {
        slide.src = imagenes[indiceSlide];
        slide.style.opacity = "1";
    }, 500);
}, 3000);

//menu desplegable (servicios)
function toggleServicios(e) {
    e.preventDefault();
    document.getElementById('dropdown-servicios').classList.toggle('active');
}

document.addEventListener('click', function(e) {
    const d = document.getElementById('dropdown-servicios');
    if (!d.contains(e.target)) d.classList.remove('active');
});